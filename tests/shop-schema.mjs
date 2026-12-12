// Shop 契约门共用的 JSON Schema 子集校验器（零依赖，Node >= 20）。
// 支持 $ref / type / required / properties / items / enum / minimum / maximum /
// multipleOf / minLength / maxLength / oneOf；其余关键字忽略。
// 直接运行：node tests/shop-schema.mjs → 6 条自检，输出 SCHEMA selfcheck=6/6。
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// 支持同文件 `#/...` 与跨文件 `xxx.schema.json#/$defs/...` 两类 $ref；
// 跨文件那类需要调用方传 deps（文件名 → 已解析 JSON），否则按无法解析报错。
function resolveRef(ref, root, deps) {
	if (typeof ref !== 'string') { return undefined }
	if (!ref.startsWith('#/')) {
		const ext = externalRoot(ref, deps)
		if (ext === undefined) { return undefined }
		const hi = ref.indexOf('#')
		if (hi === -1) { return ext }
		return resolveRef(ref.slice(hi), ext, deps)
	}
	let cur = root
	for (const raw of ref.slice(2).split('/')) {
		const key = raw.replaceAll('~1', '/').replaceAll('~0', '~')
		if (cur == null || typeof cur !== 'object') { return undefined }
		cur = cur[key]
	}
	return cur
}

function externalRoot(ref, deps) {
	if (!deps || typeof ref !== 'string') { return undefined }
	const hi = ref.indexOf('#')
	const file = hi === -1 ? ref : ref.slice(0, hi)
	return deps[file] ?? deps['./' + file]
}

function typeOk(type, value) {
	if (type === 'object') { return value !== null && typeof value === 'object' && !Array.isArray(value) }
	if (type === 'array') { return Array.isArray(value) }
	if (type === 'string') { return typeof value === 'string' }
	if (type === 'number') { return typeof value === 'number' && Number.isFinite(value) }
	if (type === 'integer') { return Number.isInteger(value) }
	if (type === 'boolean') { return typeof value === 'boolean' }
	if (type === 'null') { return value === null }
	return false
}

const KNOWN_TYPES = new Set(['object', 'array', 'string', 'number', 'integer', 'boolean', 'null'])

function enumHit(list, value) {
	const want = JSON.stringify(value)
	return list.some((item) => JSON.stringify(item) === want)
}

export function validate(schema, data, root = schema, deps = undefined) {
	const errors = []
	const walk = (s, value, at, cur = root) => {
		if (s === true || s == null) { return }
		if (s === false) { errors.push(at + '：schema 为 false'); return }
		if (typeof s !== 'object') { return }

		if (typeof s.$ref === 'string') {
			const target = resolveRef(s.$ref, cur, deps)
			if (target === undefined) { errors.push(at + '：$ref 无法解析 ' + s.$ref); return }
			walk(target, value, at, s.$ref.startsWith('#') ? cur : externalRoot(s.$ref, deps))
			return
		}

		if (typeof s.type === 'string') {
			if (!KNOWN_TYPES.has(s.type)) { errors.push(at + '：未知 type ' + s.type) }
			else if (!typeOk(s.type, value)) { errors.push(at + '：类型应为 ' + s.type + '，实为 ' + (value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value)) }
		}

		if (Array.isArray(s.enum) && !enumHit(s.enum, value)) {
			errors.push(at + '：不在 enum 内（' + JSON.stringify(value) + '）')
		}

		if (typeof value === 'number') {
			if (typeof s.minimum === 'number' && value < s.minimum) { errors.push(at + '：小于 minimum ' + s.minimum) }
			if (typeof s.maximum === 'number' && value > s.maximum) { errors.push(at + '：大于 maximum ' + s.maximum) }
			if (typeof s.multipleOf === 'number' && s.multipleOf > 0) {
				const q = value / s.multipleOf
				if (Math.abs(q - Math.round(q)) > 1e-9) { errors.push(at + '：不是 multipleOf ' + s.multipleOf + ' 的整数倍') }
			}
		}

		if (typeof value === 'string') {
			if (typeof s.minLength === 'number' && value.length < s.minLength) { errors.push(at + '：长度小于 minLength ' + s.minLength) }
			if (typeof s.maxLength === 'number' && value.length > s.maxLength) { errors.push(at + '：长度大于 maxLength ' + s.maxLength) }
		}

		if (Array.isArray(s.oneOf)) {
			let matched = 0
			for (const sub of s.oneOf) {
				if (validate(sub, value, cur, deps).ok) { matched++ }
			}
			if (matched !== 1) { errors.push(at + '：oneOf 应恰好命中 1 支，实为 ' + matched) }
		}

		if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
			if (Array.isArray(s.required)) {
				for (const key of s.required) {
					if (!Object.prototype.hasOwnProperty.call(value, key)) { errors.push(at + '：缺必填 ' + key) }
				}
			}
			if (s.properties && typeof s.properties === 'object') {
				for (const [key, sub] of Object.entries(s.properties)) {
					if (Object.prototype.hasOwnProperty.call(value, key)) { walk(sub, value[key], at + '.' + key, cur) }
				}
			}
		}

		if (Array.isArray(value) && s.items !== undefined) {
			for (let i = 0; i < value.length; i++) { walk(s.items, value[i], at + '[' + i + ']', cur) }
		}
	}
	walk(schema, data, '$')
	return { ok: errors.length === 0, errors }
}

const CASES = [
	{
		name: '合规对象（required + properties + 数值/长度约束）',
		schema: {
			type: 'object',
			required: ['id', 'priceFen'],
			properties: {
				id: { type: 'string', minLength: 2, maxLength: 20 },
				priceFen: { type: 'integer', minimum: 0, maximum: 100000, multipleOf: 1 }
			}
		},
		data: { id: 'goods-1', priceFen: 12800 },
		ok: true
	},
	{
		name: '缺必填',
		schema: {
			type: 'object',
			required: ['id', 'priceFen'],
			properties: { id: { type: 'string' }, priceFen: { type: 'integer' } }
		},
		data: { id: 'goods-1' },
		ok: false,
		expect: '缺必填'
	},
	{
		name: '类型不符',
		schema: { type: 'object', properties: { stock: { type: 'integer' } } },
		data: { stock: '86' },
		ok: false,
		expect: '类型应为 integer'
	},
	{
		name: '$ref + items 嵌套',
		schema: {
			definitions: {
				ShopTag: {
					type: 'object',
					required: ['text'],
					properties: { text: { type: 'string', minLength: 1 } }
				}
			},
			type: 'object',
			properties: {
				tags: { type: 'array', items: { $ref: '#/definitions/ShopTag' } }
			}
		},
		data: { tags: [{ text: '限时特惠' }, { text: '包邮' }] },
		ok: true
	},
	{
		name: 'enum 越界',
		schema: { type: 'object', properties: { status: { type: 'string', enum: ['on-sale', 'off-sale'] } } },
		data: { status: 'sold-out' },
		ok: false,
		expect: 'enum'
	},
	{
		name: 'oneOf 同时命中两支',
		schema: { oneOf: [{ type: 'number' }, { type: 'number', minimum: 0 }] },
		data: 5,
		ok: false,
		expect: 'oneOf'
	}
]

function runSelfCheck() {
	let pass = 0
	for (const item of CASES) {
		const result = validate(item.schema, item.data, item.schema)
		const expectErrors = item.expect ? result.errors.some((e) => e.includes(item.expect)) : true
		const good = result.ok === item.ok && expectErrors
		if (good) { pass++ }
		console.log((good ? 'PASS ' : 'FAIL ') + item.name + (good ? '' : ' → ' + JSON.stringify(result.errors)))
	}
	console.log('SCHEMA selfcheck=' + pass + '/' + CASES.length)
	return pass === CASES.length
}

const invoked = process.argv[1] ? path.resolve(process.argv[1]) : ''
const self = fileURLToPath(import.meta.url)
if (invoked.toLowerCase() === path.resolve(self).toLowerCase()) {
	process.exit(runSelfCheck() ? 0 : 1)
}
