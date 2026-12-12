// Shop 目录生成器（R12-1）：把 90 件的板块归属、props、events 汇成一份 JSON，供 hub 索引与试玩台描述表使用。
// 解析口径与 shop-props.mjs 一致（同 matchPair / splitTopLevel / parseProp / parseEvents）；产物只由本脚本写。
// 输出 CATALOG components=90 props=<n> events=<n> boards=9/90 sha=<16>；--check 另出 CHECK 行，任一不等退出 1。
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const HERE = import.meta.dirname
const SHOP = path.resolve(HERE, '..')
const ROOT = path.resolve(SHOP, '../..')
const COMP_DIR = path.join(SHOP, 'components')
// 文档已上移到仓库外（ColorUI 根 docs/），ROOT 为 colorui-x，需再上两级
const REG_DIR = path.resolve(ROOT, '../../docs/03-规则与台账/电商组件登记册.d')
const PROPS_MD = path.join(SHOP, 'PROPS.md')
const PLAYGROUND = path.join(ROOT, 'pages/shop/playground.uvue')
const OUT = path.join(SHOP, 'examples/mock/catalog.generated.uts')
const PG_SLUGS = ['goods-card', 'sku', 'address', 'order-card', 'chat-window', 'member-card']
const MIXIN_NAMES = ['customStyle', 'customClass', 'url', 'linkType']

// 板块映射逐字照方案 §4.2–§4.10；件数判据 6/23/10/5/8/9/6/16/7，脚本不读方案文档也不读网络。
const BOARDS = [
	{ key: 'shop-general', name: '通用', slugs: ['config-provider', 'login', 'result-page', 'price-block', 'amount-summary', 'agreement-check'] },
	{ key: 'shop-goods', name: '商品与导购', slugs: ['goods-card', 'category', 'goods-filter', 'product-feed', 'scroll-row', 'sku', 'search-history', 'search-suggest', 'sort-bar', 'shop-card', 'goods-gallery', 'promotion-bar', 'service-promise', 'comment', 'review-summary', 'review-detail', 'review-form', 'qa-panel', 'goods-params', 'detail-action-bar', 'coupon', 'quick-enter', 'ecard'] },
	{ key: 'shop-trade', name: '交易', slugs: ['cart-item', 'cart-bar', 'cart-bar-button', 'cart-bar-icon', 'settle-bar', 'order-goods-preview', 'coupon-picker', 'points-row', 'delivery-tip', 'pay-method-picker'] },
	{ key: 'shop-order', name: '订单', slugs: ['order-card', 'order-cancel-panel', 'order-remark', 'order-detail-header', 'order-progress'] },
	{ key: 'shop-after-sale', name: '售后', slugs: ['after-sale-entry', 'after-sale-type-picker', 'after-sale-apply', 'after-sale-detail', 'after-sale-record', 'refund-summary', 'return-logistics-form', 'after-sale-dispute'] },
	{ key: 'shop-service', name: '客服与消息', slugs: ['chat-window', 'chat-bubble', 'chat-input', 'service-card', 'quick-reply', 'conversation-list', 'message-center', 'service-rating', 'leave-message'] },
	{ key: 'shop-invoice', name: '发票', slugs: ['invoice-title-edit', 'invoice-title-list', 'receive-invoice-edit', 'receive-invoice-list', 'invoice-selector', 'invoice-detail'] },
	{ key: 'shop-fulfillment', name: '履约', slugs: ['address', 'address-edit', 'address-list', 'address-recognize', 'delivery', 'delivery-date', 'delivery-datetime', 'delivery-datetime-accurate', 'delivery-range', 'delivery-appointment', 'pickup-point', 'logistics-card', 'logistics-timeline', 'verify-code', 'receipt-card', 'install-appointment'] },
	{ key: 'shop-account', name: '账户与会员', slugs: ['user-header', 'member-card', 'points-center', 'coupon-wallet', 'favorites', 'history', 'wallet-card'] }
]

function fail(msg) {
	console.log('FATAL ' + msg)
	process.exit(1)
}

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
		return { name, type: value, def: '—' }
	}
	const inner = value.slice(1, value.lastIndexOf('}'))
	const typeM = inner.match(/\btype\s*:\s*([A-Za-z_$][\w$]*)/)
	const defaultM = inner.match(/\bdefault\s*:\s*([\s\S]*)$/)
	let def = defaultM ? defaultM[1].trim() : '—'
	def = def.replace(/,\s*required\s*:\s*(true|false)\s*$/, '').trim()
	if (def === '') { def = '—' }
	return { name, type: typeM ? typeM[1] : '—', def }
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
	return splitTopLevel(arg.slice(brace + 1, braceEnd)).map(parseProp).filter((p) => p !== null)
}

function parseEvents(src) {
	const idx = src.indexOf('defineEmits')
	if (idx < 0) { return [] }
	const open = src.indexOf('(', idx)
	if (open < 0) { return [] }
	const body = src.slice(open + 1, matchPair(src, open, '(', ')'))
	const names = []
	for (const m of body.matchAll(/['"]([A-Za-z][\w-]*)['"]/g)) { names.push(m[1]) }
	if (names.length === 0) {
		for (const m of body.matchAll(/([A-Za-z][\w-]*)\s*:/g)) { names.push(m[1]) }
	}
	return [...new Set(names)]
}

const KIND = { Boolean: 'boolean', Number: 'number', String: 'string', Array: 'array', Object: 'object' }

function kindOf(typeTok, slug, propName) {
	const direct = KIND[typeTok]
	if (direct !== undefined) { return direct }
	// `X as PropType<...>` 按内部基础类型归类；仍无法归类即退出 1
	const inner = typeTok.match(/^as PropType<(.*)>$/)
	if (inner !== null) {
		const t = inner[1].trim()
		if (/\[\]$/.test(t) || /^Array</.test(t) || /<.*\[\]>$/.test(t)) { return 'array' }
		if (/^Record</.test(t) || /^\{/.test(t)) { return 'object' }
		if (/^(boolean|string|number)$/.test(t)) { return t }
		return 'object'
	}
	if (/\[\]$/.test(typeTok)) { return 'array' }
	fail(`无法归类 prop 类型 ${slug}.${propName} type=${typeTok}`)
}

function kebabOf(name) {
	if (name.includes('-')) { return name }
	return name.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase())
}

function titleOf(slug) {
	const file = path.join(REG_DIR, slug + '.md')
	if (!fs.existsSync(file)) { fail(`登记片段不存在：${file}`) }
	const first = fs.readFileSync(file, 'utf8').replace(/^﻿/, '').split(/\r?\n/)[0]
	const m = first.match(/^#\s+(.+)$/)
	if (m === null) { fail(`登记片段无一级标题：${slug} 首行=${first}`) }
	return m[1].trim()
}

function defaultTextOf(kind, def) {
	if (kind === 'array') { return '[]' }
	if (kind === 'object') { return '{}' }
	if (def === '—') { return '' }
	const m = def.match(/^(['"])([\s\S]*?)\1$/)
	if (m !== null) { return m[2] }
	return def.replace(/\s+/g, ' ').trim()
}

// 板块映射自证：slug 必须存在且只出现一次，件数必须等于契约值
const expectCounts = [6, 23, 10, 5, 8, 9, 6, 16, 7]
const seen = new Map()
BOARDS.forEach((b, bi) => {
	if (b.slugs.length !== expectCounts[bi]) {
		fail(`板块 ${b.key} 件数 ${b.slugs.length} ≠ 契约 ${expectCounts[bi]}`)
	}
	for (const s of b.slugs) {
		if (seen.has(s)) { fail(`slug 在板块映射里重复出现：${s}`) }
		seen.set(s, b.key)
		if (!fs.existsSync(path.join(COMP_DIR, 'cu-shop-' + s))) { fail(`板块映射里的组件目录不存在：cu-shop-${s}`) }
	}
})

const dirs = fs.readdirSync(COMP_DIR, { withFileTypes: true })
	.filter((e) => e.isDirectory() && /^cu-shop-/.test(e.name))
	.map((e) => e.name.slice('cu-shop-'.length))
	.sort()
if (dirs.length !== 90) { fail(`组件目录数 ${dirs.length} ≠ 90`) }
for (const s of dirs) {
	if (!seen.has(s)) { fail(`组件未归入任何板块：cu-shop-${s}`) }
}

const components = {}
let propsTotal = 0
let eventsTotal = 0
let editableTotal = 0
const hashParts = []
for (const slug of dirs) {
	const file = path.join(COMP_DIR, 'cu-shop-' + slug, 'cu-shop-' + slug + '.uvue')
	if (!fs.existsSync(file)) { fail(`主源码文件不存在：${file}`) }
	const src = fs.readFileSync(file, 'utf8')
	const cnName = titleOf(slug)
	const props = parseProps(src).map((p) => {
		const kind = kindOf(p.type, slug, p.name)
		const mixin = MIXIN_NAMES.includes(p.name)
		const editable = !mixin && kind !== 'array' && kind !== 'object'
		if (editable) { editableTotal++ }
		return { name: p.name, kebab: kebabOf(p.name), kind, defaultText: defaultTextOf(kind, p.def), mixin, editable }
	})
	const events = parseEvents(src).map((e) => ({ name: e, kebab: kebabOf(e) }))
	propsTotal += props.length
	eventsTotal += events.length
	components[slug] = { props, events }
	hashParts.push(src)
	hashParts.push('# ' + cnName + '\n')
}

const boards = BOARDS.map((b) => ({
	key: b.key,
	name: b.name,
	components: b.slugs.map((s) => ({ slug: s, name: titleOf(s) }))
}))

const catalog = { boards, components }
const json = JSON.stringify(catalog)
const sha16 = crypto.createHash('sha256').update(hashParts.join('\n'), 'utf8').digest('hex').slice(0, 16)
const escaped = json.replaceAll('\\', '\\\\').replaceAll('`', '\\`').replaceAll('${', '\\${')
const content = '// sha256: ' + sha16 + '\nexport const shopCatalogJson: string = `' + escaped + '`\n'

const check = process.argv.includes('--check')
if (!check) {
	fs.mkdirSync(path.dirname(OUT), { recursive: true })
	const tmp = OUT + '.tmp'
	fs.writeFileSync(tmp, content)
	fs.renameSync(tmp, OUT)
	console.log(`CATALOG components=${dirs.length} props=${propsTotal} events=${eventsTotal} boards=${BOARDS.length}/90 sha=${sha16}`)
	process.exit(0)
}

// --check：不写文件，只核对与 PROPS.md 的总数、试玩台绑定完整性与 switch 分支数
function propsMdTotals() {
	const lines = fs.readFileSync(PROPS_MD, 'utf8').split(/\r?\n/)
	let section = ''
	let rows = 0
	let events = 0
	for (const l of lines) {
		if (l.startsWith('### ')) { section = l.slice(4).trim(); continue }
		if (l.startsWith('## ')) { section = ''; continue }
		if (!l.startsWith('| `')) { continue }
		if (section === 'Props') { rows++ }
		else if (section === 'Events') { events++ }
	}
	return { rows, events }
}

const mdTotals = propsMdTotals()
const pgSrc = fs.readFileSync(PLAYGROUND, 'utf8')
let bound = 0
let expect = 0
const missing = []
for (const slug of PG_SLUGS) {
	const c = components[slug]
	if (c === undefined) { fail(`试玩台组件不在 catalog：${slug}`) }
	for (const p of c.props) {
		if (p.mixin) { continue }
		expect++
		if (pgSrc.includes(`:${p.name}="`) || pgSrc.includes(`:${p.kebab}="`)) { bound++ }
		else { missing.push(`${slug}:${p.name}`) }
	}
	for (const e of c.events) {
		expect++
		if (pgSrc.includes(`@${e.name}="`) || pgSrc.includes(`@${e.kebab}="`)) { bound++ }
		else { missing.push(`${slug}@${e.name}`) }
	}
}
const pgEditable = PG_SLUGS.reduce((n, s) => n + Math.min(components[s].props.filter((p) => p.editable).length, 8), 0)
const caseLines = (pgSrc.match(/^\s*case '/gm) || []).length
if (caseLines !== pgEditable) { missing.push(`case 分支 ${caseLines} ≠ editable ${pgEditable}`) }
const ok = propsTotal === mdTotals.rows && eventsTotal === mdTotals.events && bound === expect && caseLines === pgEditable
if (!ok) {
	for (const m of missing) { console.log('MISSING ' + m) }
}
console.log(`CHECK props=${propsTotal}/${mdTotals.rows} events=${eventsTotal}/${mdTotals.events} pg=${bound}/${expect} ${ok ? 'PASS' : 'FAIL'}`)
process.exit(ok ? 0 : 1)
