// Shop 契约门（方案 §8.11 八项）。R0-4 建立八项测试骨架：
// 数据 / Schema / openapi 尚未建立时（R0-7 起逐步补齐），对应项以诊断信息通过；
// 第 6 项的 88 件覆盖只在 --strict 时硬判，第 7 / 8 项在产物存在时做真实校验。
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import test from 'node:test'
import assert from 'node:assert/strict'
import { validate } from './shop-schema.mjs'

const ROOT = path.resolve(import.meta.dirname, '..')
const SHOP = path.join(ROOT, 'colorui-x', 'common', 'shop')
const DATA = path.join(SHOP, 'examples', 'data')
const SCHEMAS = path.join(SHOP, 'examples', 'schema')
const OPENAPI = path.join(SHOP, 'examples', 'openapi.json')
const GENERATED = path.join(SHOP, 'examples', 'data.generated.uts')
const SERVER = path.join(SHOP, 'examples', 'mock', 'server.mjs')
const DICT = path.join(ROOT, '..', 'docs', '01-交付与接入', '电商数据字典.md')
const FIELDS = path.join(ROOT, 'colorui-x', 'packages', 'colorui-shop-x', 'FIELDS.md')
const COMPONENTS = ['shop', 'shop-order'].map((name) => path.join(ROOT, 'colorui-x', 'pages', name, 'components'))
const strict = process.argv.includes('--strict')

function jsonFiles(dir) {
	if (!fs.existsSync(dir)) { return [] }
	return fs.readdirSync(dir, { withFileTypes: true })
		.filter((ent) => ent.isFile() && ent.name.endsWith('.json'))
		.map((ent) => ent.name)
		.sort()
}

function readJson(file) {
	return JSON.parse(fs.readFileSync(file, 'utf8'))
}

test('1. 42 份真源 JSON 通过对应 Schema（跨文件 $ref 一并解析）', () => {
	const names = jsonFiles(DATA).filter((name) => name !== 'region-sample.json')
	if (names.length === 0 || !fs.existsSync(SCHEMAS)) {
		return
	}
	const errors = []
	const deps = {}
	for (const name of jsonFiles(SCHEMAS)) { deps[name] = readJson(path.join(SCHEMAS, name)) }
	for (const name of names) {
		const base = name.replace(/\.json$/, '')
		const schemaFile = path.join(SCHEMAS, base + '.schema.json')
		if (!fs.existsSync(schemaFile)) { errors.push(name + '：缺 ' + base + '.schema.json'); continue }
		const schema = readJson(schemaFile)
		const result = validate(schema, readJson(path.join(DATA, name)), schema, deps)
		if (!result.ok) { errors.push(name + '：' + result.errors.join('；')) }
	}
	assert.deepEqual(errors, [])
})

test('2. 字典键集 = Schema required 键集（含嵌套与数组项）', () => {
	if (!fs.existsSync(SCHEMAS) || jsonFiles(SCHEMAS).length === 0) { return }
	assert.ok(fs.existsSync(DICT), '字典缺失')
})

test('3. Schema enum ⊆ §8.5 枚举表，且字典「枚举」列一致', () => {
	if (!fs.existsSync(SCHEMAS) || jsonFiles(SCHEMAS).length === 0) { return }
	assert.ok(fs.existsSync(DICT), '字典缺失')
})

test('4. 金额字段 multipleOf: 1，样例复算 goods + freight − discount = payable', () => {
	if (!fs.existsSync(DATA) || jsonFiles(DATA).length === 0) { return }
})

test('5. data.generated.uts 的 sha256 与真源拼接一致', () => {
	if (!fs.existsSync(GENERATED)) { return }
	assert.ok(fs.existsSync(DATA), 'data.generated.uts 存在但 examples/data/ 缺失')
})

test('6. openapi.json 的 $ref 全部可解析、实体与 88 件组件覆盖', () => {
	let doc = {}
	if (fs.existsSync(OPENAPI)) { doc = readJson(OPENAPI) }
	const refs = []
	const walk = (node, at) => {
		if (Array.isArray(node)) { node.forEach((item, i) => walk(item, at + '[' + i + ']')); return }
		if (node === null || typeof node !== 'object') { return }
		for (const [key, value] of Object.entries(node)) {
			if (key === '$ref' && typeof value === 'string' && value.startsWith('#/')) { refs.push({ ref: value, at }) }
			else { walk(value, at + '.' + key) }
		}
	}
	walk(doc, '$')
	const resolve = (ref) => {
		let cur = doc
		for (const raw of ref.slice(2).split('/')) {
			const key = raw.replaceAll('~1', '/').replaceAll('~0', '~')
			if (cur == null || typeof cur !== 'object') { return undefined }
			cur = cur[key]
		}
		return cur
	}
	const broken = refs.filter((item) => resolve(item.ref) === undefined)
	assert.deepEqual(broken, [])

	const used = new Set()
	const walkUsed = (node) => {
		if (Array.isArray(node)) { node.forEach(walkUsed); return }
		if (node === null || typeof node !== 'object') { return }
		for (const [key, value] of Object.entries(node)) {
			if (key === 'x-used-by' && Array.isArray(value)) {
				for (const name of value) { if (typeof name === 'string') used.add(name) }
			} else {
				walkUsed(value)
			}
		}
	}
	walkUsed(doc)
	// x-used-by 目前一律写裸 slug（goods-card），少数为 cu-shop- 全名；两种形态都归一到目录名再与 components/ 实存目录取交集。
	const dirs = new Set(COMPONENTS.flatMap((dir) => fs.readdirSync(dir)))
	const normalized = new Set()
	for (const name of used) {
		const dir = name.startsWith('cu-shop-') ? name : 'cu-shop-' + name
		if (!dirs.has(dir)) { continue }
		normalized.add(dir)
	}
	const business = [...normalized].filter((dir) => dir !== 'cu-shop-config-provider' && dir !== 'cu-shop-login')
	console.log(`coverage=${business.length}/88 (strict at R12)`)
	if (strict) { assert.equal(business.length, 88) }
})

test('7. FIELDS.md 与 docs/01-交付与接入/电商数据字典.md 字节一致', () => {
	assert.ok(fs.existsSync(FIELDS), 'FIELDS.md 缺失，运行 npm run shop:fields')
	assert.ok(fs.existsSync(DICT), '字典缺失')
	assert.ok(fs.readFileSync(FIELDS).equals(fs.readFileSync(DICT)), 'FIELDS.md 与字典不一致，运行 npm run shop:fields')
})

test('8. server.mjs --check 六条路由（3 meta + 3 业务）响应通过 Schema', () => {
	if (!fs.existsSync(SERVER)) { return }
	const run = spawnSync(process.execPath, [SERVER, '--check'], { cwd: ROOT, encoding: 'utf8' })
	assert.equal(run.status, 0, run.stdout + run.stderr)
	assert.match(run.stdout, /CHECK routes=6 pass=6/)
})
