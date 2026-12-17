// Shop PROPS 生成器（R0-4）：文本抽取各组件 defineProps / defineEmits / <slot>，不执行组件。
// 产物固定放在包内 PROPS.md；输出 PROPS components=<n> rows=<n> slots=<n> events=<n>。
import fs from 'node:fs'
import path from 'node:path'

const HERE = import.meta.dirname
const SHOP = path.resolve(HERE, '..')
const ROOT = path.resolve(SHOP, '..', '..', '..')
const COMP_DIRS = [
	path.join(ROOT, 'colorui-x', 'pages', 'shop', 'components'),
	path.join(ROOT, 'colorui-x', 'pages', 'shop-order', 'components')
]
const argv = process.argv.slice(2)
const outIndex = argv.indexOf('--out')
const OUT = outIndex >= 0 && outIndex + 1 < argv.length ? path.resolve(argv[outIndex + 1]) : path.join(SHOP, 'PROPS.md')
const BANNER = '生成物，手改即缺陷'

function matchPair(src, open, left, right) {
	let depth = 0
	let quote = ''
	let esc = false
	for (let i = open; i < src.length; i++) {
		const c = src[i]
		if (quote !== '') {
			if (esc) { esc = false }
			else if (c === '\\') { esc = true }
			else if (c === quote) { quote = '' }
			continue
		}
		if (c === '"' || c === "'" || c === '`') { quote = c; continue }
		if (c === left) { depth++ }
		else if (c === right) {
			depth--
			if (depth === 0) { return i }
		}
	}
	return -1
}

function splitTopLevel(body) {
	const parts = []
	let depth = 0
	let quote = ''
	let esc = false
	let start = 0
	for (let i = 0; i < body.length; i++) {
		const c = body[i]
		if (quote !== '') {
			if (esc) { esc = false }
			else if (c === '\\') { esc = true }
			else if (c === quote) { quote = '' }
			continue
		}
		if (c === '"' || c === "'" || c === '`') { quote = c; continue }
		if (c === '{' || c === '[' || c === '(') { depth++ }
		else if (c === '}' || c === ']' || c === ')') { depth-- }
		else if (c === ',' && depth === 0) {
			parts.push(body.slice(start, i))
			start = i + 1
		}
	}
	parts.push(body.slice(start))
	return parts.map((p) => p.trim()).filter((p) => p !== '')
}

function parseProp(entry) {
	const m = entry.match(/^([A-Za-z_$][\w$]*)\s*:\s*([\s\S]*)$/)
	if (!m) { return null }
	const name = m[1]
	let value = m[2].trim()
	if (value.endsWith(',')) { value = value.slice(0, -1).trim() }
	if (!value.startsWith('{')) {
		return { name, type: value, def: '—', required: '否' }
	}
	const inner = value.slice(1, value.lastIndexOf('}'))
	const typeM = inner.match(/\btype\s*:\s*([A-Za-z_$][\w$]*)/)
	const defaultM = inner.match(/\bdefault\s*:\s*([\s\S]*)$/)
	let def = defaultM ? defaultM[1].trim() : '—'
	def = def.replace(/,\s*required\s*:\s*(true|false)\s*$/, '').trim()
	if (def === '') { def = '—' }
	const required = /\brequired\s*:\s*true\b/.test(inner) ? '是' : '否'
	return { name, type: typeM ? typeM[1] : '—', def, required }
}

function parseProps(src) {
	const idx = src.indexOf('defineProps')
	if (idx < 0) { return [] }
	const open = src.indexOf('(', idx)
	if (open < 0) { return [] }
	const close = matchPair(src, open, '(', ')')
	if (close < 0) { return [] }
	const arg = src.slice(open + 1, close)
	const brace = arg.indexOf('{')
	if (brace < 0) { return [] }
	const braceEnd = matchPair(arg, brace, '{', '}')
	if (braceEnd < 0) { return [] }
	const body = arg.slice(brace + 1, braceEnd)
	return splitTopLevel(body).map(parseProp).filter((p) => p !== null)
}

function parseEvents(src) {
	const idx = src.indexOf('defineEmits')
	if (idx < 0) { return [] }
	const open = src.indexOf('(', idx)
	if (open < 0) { return [] }
	const close = matchPair(src, open, '(', ')')
	if (close < 0) { return [] }
	const body = src.slice(open + 1, close)
	const names = []
	for (const m of body.matchAll(/['"]([A-Za-z][\w-]*)['"]/g)) { names.push(m[1]) }
	if (names.length === 0) {
		for (const m of body.matchAll(/([A-Za-z][\w-]*)\s*:/g)) { names.push(m[1]) }
	}
	return [...new Set(names)]
}

function parseSlots(src) {
	const template = src.split('<script')[0]
	const names = []
	for (const m of template.matchAll(/<slot\b([^>]*)>/g)) {
		const nameM = m[1].match(/\bname\s*=\s*["']([^"']+)["']/)
		names.push(nameM ? nameM[1] : 'default')
	}
	return names
}

function cell(value) {
	return String(value).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim()
}

const components = []
for (const COMP_DIR of COMP_DIRS) {
	if (!fs.existsSync(COMP_DIR)) { continue }
	for (const ent of fs.readdirSync(COMP_DIR, { withFileTypes: true })) {
		if (!ent.isDirectory() || !/^cu-shop-/.test(ent.name)) { continue }
		const dir = path.join(COMP_DIR, ent.name)
		const main = path.join(dir, ent.name + '.uvue')
		const files = fs.readdirSync(dir).filter((name) => name.endsWith('.uvue')).sort()
		const file = fs.existsSync(main) ? main : (files.length ? path.join(dir, files[0]) : '')
		if (file === '') { continue }
		const src = fs.readFileSync(file, 'utf8')
		components.push({
			name: ent.name,
			props: parseProps(src),
			events: parseEvents(src),
			slots: parseSlots(src)
		})
	}
}

let rows = 0
let slots = 0
let events = 0
const blocks = [BANNER, '', '# Shop 组件 Props / Events / Slots', '']
for (const comp of components) {
	rows += comp.props.length
	slots += comp.slots.length
	events += comp.events.length
	blocks.push('## ' + comp.name, '')
	blocks.push('### Props', '')
	blocks.push('| 名称 | 类型 | 默认 | 必填 |')
	blocks.push('|---|---|---|---|')
	if (comp.props.length === 0) {
		blocks.push('| — | — | — | — |')
	} else {
		for (const p of comp.props) {
			blocks.push('| `' + p.name + '` | `' + cell(p.type) + '` | `' + cell(p.def) + '` | ' + p.required + ' |')
		}
	}
	blocks.push('', '### Events', '')
	blocks.push('| 名称 | 载荷 |')
	blocks.push('|---|---|')
	if (comp.events.length === 0) {
		blocks.push('| — | — |')
	} else {
		for (const e of comp.events) { blocks.push('| `' + e + '` | 见组件文档 |') }
	}
	blocks.push('', '### Slots', '')
	blocks.push('| 名称 |')
	blocks.push('|---|')
	if (comp.slots.length === 0) {
		blocks.push('| — |')
	} else {
		for (const s of comp.slots) { blocks.push('| `' + s + '` |') }
	}
	blocks.push('')
}

const tmp = OUT + '.tmp'
fs.mkdirSync(path.dirname(OUT), { recursive: true })
fs.writeFileSync(tmp, blocks.join('\n'))
fs.renameSync(tmp, OUT)

console.log(`PROPS components=${components.length} rows=${rows} slots=${slots} events=${events}`)
