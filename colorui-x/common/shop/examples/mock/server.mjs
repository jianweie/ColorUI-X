// Shop 零依赖 mock server（R0-7 三条 meta 路由 + R12-3 业务路由分发，方案 §8.10）。
// 业务路由表由 examples/openapi.json 每条 operation 的 200 响应形状反查实体：
// 单对象 = $ref 指 ../schema/<entity>.schema.json；数组根 = items.$ref；信封 = properties.items.items.$ref（或 allOf 内同路径）。
// 反查不到的记入 unmapped（响应 501 + ErrorEnvelope），启动时逐条列出。
// 只用 node:http / node:fs / node:path；无鉴权、无写入落盘、无数据库，重启即复原。
// --check：listen(0) 起临时端口 → 自请求 3 条 meta + 3 条业务 → 用 tests/shop-schema.mjs 校验 → 退出 0/1。
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { validate } from '../../../../../tests/shop-schema.mjs'

const HERE = import.meta.dirname
const SHOP = path.resolve(HERE, '..', '..')
const EXAMPLES = path.join(SHOP, 'examples')
const DATA = path.join(EXAMPLES, 'data')
const SCEN_DIR = path.join(DATA, 'scenarios')
const SCHEMA_DIR = path.join(EXAMPLES, 'schema')
const COMMON = path.join(SCHEMA_DIR, 'common.schema.json')
const OPENAPI = path.join(EXAMPLES, 'openapi.json')
const CHECK_MODE = process.argv.includes('--check')
const METHODS = ['get', 'put', 'post', 'delete']
const ENTITY_REF = /^\.\.\/schema\/([a-z0-9-]+)\.schema\.json$/

function argValue(name, fallback) {
	const i = process.argv.indexOf(name)
	return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback
}

const basePort = Number(argValue('--port', '8787'))
const latencyMs = Math.max(0, Number(argValue('--latency', '0')) || 0)

function jsonFiles(dir) {
	if (!fs.existsSync(dir)) { return [] }
	return fs.readdirSync(dir, { withFileTypes: true })
		.filter((ent) => ent.isFile() && ent.name.endsWith('.json'))
		.map((ent) => ent.name.replace(/\.json$/, ''))
		.sort()
}

function entityNames() {
	return jsonFiles(DATA)
}

function scenarioNames() {
	return jsonFiles(SCEN_DIR)
}

const ROUTES = [
	{
		method: 'GET',
		path: '/health',
		handle: () => ({ status: 'ok', operations: ROUTES.length, entities: entityNames().length })
	},
	{
		method: 'GET',
		path: '/entities',
		handle: () => ({ entities: entityNames() }),
		empty: () => ({ entities: [] })
	},
	{
		method: 'GET',
		path: '/scenarios',
		handle: () => ({ scenarios: scenarioNames() }),
		empty: () => ({ scenarios: [] })
	}
]

const cache = new Map()
function readJson(file) {
	if (!cache.has(file)) {
		cache.set(file, fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : undefined)
	}
	return cache.get(file)
}

function entityOf(ref) {
	const m = ENTITY_REF.exec(ref)
	if (!m) { return null }
	return fs.existsSync(path.join(DATA, m[1] + '.json')) ? m[1] : null
}

function refText(schema) {
	if (!schema || typeof schema !== 'object') { return '<none>' }
	if (typeof schema.$ref === 'string') { return schema.$ref }
	if (schema.items && typeof schema.items.$ref === 'string') { return schema.items.$ref }
	const inner = schema.properties?.items?.items
	if (inner && typeof inner.$ref === 'string') { return inner.$ref }
	return '<none>'
}

function parseSchema(schema) {
	if (!schema || typeof schema !== 'object') { return null }
	if (typeof schema.$ref === 'string') {
		const entity = entityOf(schema.$ref)
		if (entity) { return { kind: 'ref', entity } }
	}
	if (schema.type === 'array' && schema.items && typeof schema.items.$ref === 'string') {
		const entity = entityOf(schema.items.$ref)
		if (entity) { return { kind: 'array', entity } }
	}
	const inner = schema.properties?.items?.items
	if (inner && typeof inner.$ref === 'string') {
		const entity = entityOf(inner.$ref)
		if (entity) { return { kind: 'envelope', entity } }
	}
	for (const part of schema.allOf ?? []) {
		const parsed = parseSchema(part)
		if (parsed) { return parsed }
	}
	return null
}

function toMatcher(template) {
	const body = template
		.split('/')
		.map((seg) => (seg.startsWith('{') && seg.endsWith('}') ? '[^/]+' : seg.replaceAll(/[.*+?^${}()|[\]\\]/g, '\\$&')))
		.join('/')
	return new RegExp('^' + body + '$')
}

const openapi = readJson(OPENAPI) ?? { paths: {} }
const OPS = []
let seq = 0
for (const [template, item] of Object.entries(openapi.paths ?? {})) {
	for (const method of METHODS) {
		const op = item[method]
		if (!op || typeof op !== 'object' || op['x-meta'] === true) { continue }
		seq++
		const schema = op.responses?.['200']?.content?.['application/json']?.schema
		OPS.push({
			seq,
			method: method.toUpperCase(),
			path: template,
			matcher: toMatcher(template),
			rank: template.includes('{') ? 1 : 0,
			route: parseSchema(schema),
			ref: refText(schema)
		})
	}
}
const BIZ = OPS.filter((item) => item.route)
const UNMAPPED = OPS.filter((item) => !item.route)
// 字面量段先于 {id} 模板匹配：否则 GET /goods/sort-options 会被 GET /goods/{id} 抢先命中并回显错误形状的数据。
const DISPATCH = [...OPS].sort((a, b) => a.rank - b.rank || a.seq - b.seq)

function envelope(items) {
	return { items, page: 1, pageSize: 20, total: items.length, hasMore: false }
}

const commonDoc = readJson(COMMON) ?? { $defs: {} }

// tests/shop-schema.mjs 的 resolveRef 只认 #/ 开头的指针，故把 common.schema.json 的指针（实体 Schema 内写成
// common.schema.json#/…，openapi 里写成 ../schema/common.schema.json#/…）改写为本文件内指针，并把公共 $defs 挂进副本。
function entitySchema(entity) {
	const raw = readJson(path.join(SCHEMA_DIR, entity + '.schema.json'))
	if (!raw) { return undefined }
	const copy = JSON.parse(JSON.stringify(raw))
	copy.$defs = JSON.parse(JSON.stringify({ ...(commonDoc.$defs ?? {}), ...(copy.$defs ?? {}) }))
	const rewrite = (node) => {
		if (Array.isArray(node)) {
			node.forEach(rewrite)
			return
		}
		if (node === null || typeof node !== 'object') { return }
		for (const [key, value] of Object.entries(node)) {
			if (key === '$ref' && typeof value === 'string') {
				const m = /(?:^\.\.\/schema\/)?common\.schema\.json(#.*)$/.exec(value)
				if (m) { node[key] = m[1] }
			} else {
				rewrite(value)
			}
		}
	}
	rewrite(copy)
	return copy
}

function bizPayload(route, scenario) {
	if (scenario === 'empty') {
		if (route.kind === 'ref') { return readJson(path.join(SCEN_DIR, route.entity + '.empty.json')) ?? {} }
		if (route.kind === 'array') { return [] }
		return envelope([])
	}
	const raw = readJson(path.join(DATA, route.entity + '.json'))
	const list = Array.isArray(raw) ? raw : [raw]
	if (route.kind === 'ref') { return raw }
	if (route.kind === 'array') { return list }
	return envelope(list)
}

const CORS = {
	'Access-Control-Allow-Origin': '*',
	'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
	'Access-Control-Allow-Headers': '*'
}

function send(res, status, payload) {
	res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', ...CORS })
	res.end(JSON.stringify(payload))
}

function echoBody(req, res, entity) {
	let body = ''
	req.setEncoding('utf8')
	req.on('data', (chunk) => { body += chunk })
	req.on('end', () => {
		let payload = body
		try {
			payload = JSON.parse(body)
		} catch (e) {
			payload = body
		}
		// 写方法：回显请求体并按真源规则返回实体（方案 §8.10「回显请求体与更新后的实体」）；两个平面对象时按字段合并。
		if (entity && isPlainObject(entity) && isPlainObject(payload)) {
			send(res, 200, { ...entity, ...payload })
			return
		}
		send(res, 200, entity ?? payload)
	})
}

function isPlainObject(value) {
	return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function findBiz(method, pathname) {
	return DISPATCH.find((item) => item.method === method && item.matcher.test(pathname))
}

function handler(req, res) {
	const url = new URL(req.url ?? '/', 'http://127.0.0.1')
	if (req.method === 'OPTIONS') {
		res.writeHead(204, CORS)
		res.end()
		return
	}
	const scenario = url.searchParams.get('scenario') ?? ''
	const delay = latencyMs + (scenario === 'slow' ? 1500 : 0)
	const run = () => {
		if (scenario === 'error') {
			send(res, 500, { code: 'MOCK_ERROR', message: '场景参数 scenario=error' })
			return
		}
		const route = ROUTES.find((item) => item.method === req.method && item.path === url.pathname)
		if (route) {
			if (scenario === 'empty' && route.empty) {
				send(res, 200, route.empty())
			} else {
				send(res, 200, route.handle())
			}
			return
		}
		const op = findBiz(req.method ?? 'GET', url.pathname)
		if (op) {
			if (!op.route) {
				send(res, 501, { code: 'MOCK_UNMAPPED', message: 'operation #' + op.seq + ' ' + op.method + ' ' + op.path + ' 的 200 响应指向 ' + op.ref + '，反查不到实体数据文件' })
				return
			}
			if (req.method === 'GET' || req.method === 'HEAD') {
				send(res, 200, bizPayload(op.route, scenario))
				return
			}
			echoBody(req, res, bizPayload(op.route, scenario))
			return
		}
		if (req.method !== 'GET' && req.method !== 'HEAD') {
			echoBody(req, res)
			return
		}
		send(res, 404, { code: 'NOT_FOUND', message: '未找到路由 ' + req.method + ' ' + url.pathname })
	}
	if (delay > 0) {
		setTimeout(run, delay)
	} else {
		run()
	}
}

function printRouteTable() {
	for (const item of ROUTES) { console.log('ROUTE ' + item.method + ' ' + item.path) }
	for (const item of BIZ) { console.log('ROUTE #' + item.seq + ' ' + item.method + ' ' + item.path) }
	for (const item of UNMAPPED) { console.log('UNMAPPED #' + item.seq + ' ' + item.method + ' ' + item.path + ' ' + item.ref) }
}

function startServer(port, retriesLeft) {
	const server = http.createServer(handler)
	server.on('error', (err) => {
		if (err.code === 'EADDRINUSE' && retriesLeft > 0) {
			server.close()
			startServer(port + 1, retriesLeft - 1)
			return
		}
		console.log('FAIL MOCK 启动失败：' + err.message)
		process.exit(1)
	})
	server.listen(port, '127.0.0.1', () => {
		console.log('MOCK http://127.0.0.1:' + port + ' operations=' + (ROUTES.length + BIZ.length + UNMAPPED.length))
		printRouteTable()
		if (UNMAPPED.length > 0) {
			console.log('NOTE unmapped=' + UNMAPPED.length + '（这些 operation 响应 501，逐条见 docs/04-测试与验收/实测记录/Shop-2026-10-30/R12-3.md）')
		}
	})
}

function httpGet(port, pathname) {
	return new Promise((resolve, reject) => {
		const req = http.get({ host: '127.0.0.1', port, path: pathname }, (res) => {
			let body = ''
			res.setEncoding('utf8')
			res.on('data', (chunk) => { body += chunk })
			res.on('end', () => resolve({ status: res.statusCode, body }))
		})
		req.on('error', reject)
	})
}

const META_CHECKS = [
	{ path: '/health', def: 'Health' },
	{ path: '/entities', def: 'EntityList' },
	{ path: '/scenarios', def: 'ScenarioList' }
]

const BIZ_CHECKS = ['/goods', '/orders?status=', '/checkout'].map((p) => ({ path: p }))

async function runCheck() {
	const checks = [...META_CHECKS, ...BIZ_CHECKS]
	const server = http.createServer(handler)
	await new Promise((resolve, reject) => {
		server.once('error', reject)
		server.listen(0, '127.0.0.1', resolve)
	})
	const port = server.address().port
	let pass = 0
	const failures = []
	for (const item of checks) {
		let result
		try {
			result = await httpGet(port, item.path)
		} catch (e) {
			failures.push(item.path + ' 请求失败：' + e.message)
			continue
		}
		if (result.status !== 200) {
			failures.push(item.path + ' 期望 HTTP 200，实为 ' + result.status + ' 响应=' + result.body)
			continue
		}
		let data
		try {
			data = JSON.parse(result.body)
		} catch (e) {
			failures.push(item.path + ' 响应不是 JSON：' + result.body.slice(0, 80))
			continue
		}
		const verdict = item.def
			? validate({ $ref: '#/$defs/' + item.def }, data, commonDoc)
			: validateBiz(item.path, data)
		if (verdict.ok) {
			pass++
		} else {
			failures.push(item.path + ' Schema 校验失败：' + verdict.errors.join('；') + ' 响应=' + result.body.slice(0, 200))
		}
	}
	await new Promise((resolve) => server.close(resolve))
	if (UNMAPPED.length > 0) { console.log('NOTE unmapped=' + UNMAPPED.length + '（--check 抽样 6 条不含这些路由）') }
	for (const line of failures) { console.log('FAIL ' + line) }
	console.log('CHECK routes=' + checks.length + ' pass=' + pass)
	process.exit(failures.length === 0 ? 0 : 1)
}

function validateBiz(request, data) {
	const pathname = request.split('?')[0]
	const op = BIZ.find((item) => item.method === 'GET' && item.path === pathname)
	if (!op) { return { ok: false, errors: ['路由表里没有 GET ' + pathname] } }
	const route = op.route
	const schema = entitySchema(route.entity)
	if (!schema) { return { ok: false, errors: ['缺 schema/' + route.entity + '.schema.json'] } }
	const each = (list, label) => {
		const bad = []
		list.forEach((entry, i) => {
			const v = validate(schema, entry, schema)
			if (!v.ok) { bad.push(label + '[' + i + '] ' + v.errors.join('；')) }
		})
		return bad
	}
	if (route.kind === 'envelope') {
		const bad = []
		for (const key of ['items', 'page', 'pageSize', 'total', 'hasMore']) {
			if (data[key] === undefined) { bad.push('信封缺 ' + key) }
		}
		if (!Array.isArray(data.items)) { return { ok: false, errors: bad.concat(['items 不是数组']) } }
		const itemErrors = each(data.items, 'items')
		return { ok: bad.length === 0 && itemErrors.length === 0, errors: bad.concat(itemErrors) }
	}
	if (route.kind === 'array') {
		if (!Array.isArray(data)) { return { ok: false, errors: ['响应不是数组，实体 ' + route.entity] } }
		const itemErrors = each(data, '$')
		return { ok: itemErrors.length === 0, errors: itemErrors }
	}
	return validate(schema, data, schema)
}

if (CHECK_MODE) {
	runCheck()
} else {
	startServer(basePort, 10)
}
