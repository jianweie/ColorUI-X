// Shop 片段门（R12-2）：核对 examples/snippets/ 的 90 份「复制即用」片段。
// 真值来自 examples/mock/catalog.generated.uts（props / events 的 kebab）与 examples/mock/{index,nested}.uts（mock 函数名）。
// 直接跑：node tests/shop-snippets.test.mjs；经 npm test 亦可。任一失败退出 1。
import fs from 'node:fs'
import path from 'node:path'
import { test, after } from 'node:test'

const ROOT = path.resolve(import.meta.dirname, '..')
const SHOP = path.join(ROOT, 'colorui-x', 'uni_modules', 'colorui-shop')
const SNIPPETS = path.join(SHOP, 'examples', 'snippets')
const MOCK_INDEX = path.join(SHOP, 'examples', 'mock', 'index.uts')
const MOCK_NESTED = path.join(SHOP, 'examples', 'mock', 'nested.uts')

const catalog = JSON.parse(
	fs.readFileSync(path.join(SHOP, 'examples', 'mock', 'catalog.generated.uts'), 'utf8')
		.split('`')[1]
		.replaceAll('\\${', '${').replaceAll('\\`', '`').replaceAll('\\\\', '\\')
)
const slugs = Object.keys(catalog.components).sort()

const files = fs.existsSync(SNIPPETS)
	? fs.readdirSync(SNIPPETS).filter((f) => f.endsWith('.uvue.txt')).sort()
	: []

const read = (f) => fs.readFileSync(path.join(SNIPPETS, f), 'utf8')

let failTotal = 0
let tagTotal = 0
let propTotal = 0
let eventTotal = 0

function finish(bad) {
	failTotal += bad.length
	if (bad.length > 0) { throw new Error(bad.join('\n  ')) }
}

test('片段文件与 90 个 slug 一一对应', () => {
	const bad = []
	if (slugs.length !== 90) { bad.push(`catalog 组件数 ${slugs.length} ≠ 90`) }
	const expected = slugs.map((s) => s + '.uvue.txt')
	const extra = files.filter((f) => !expected.includes(f))
	const missing = expected.filter((f) => !files.includes(f))
	if (extra.length) { bad.push('多出片段：' + extra.join(' / ')) }
	if (missing.length) { bad.push('缺片段：' + missing.join(' / ')) }
	if (files.length !== 90) { bad.push(`片段份数 ${files.length} ≠ 90`) }
	finish(bad)
})

test('每份恰好一个 <cu-shop- 标签且标签名 = 本份 slug', () => {
	const bad = []
	for (const f of files) {
		const slug = f.replace(/\.uvue\.txt$/, '')
		const tags = read(f).match(/<cu-shop-[a-z0-9-]+/g) || []
		if (tags.length !== 1) { bad.push(`${f}：标签数 ${tags.length} ≠ 1`); continue }
		tagTotal++
		if (tags[0] !== `<cu-shop-${slug}`) { bad.push(`${f}：标签 ${tags[0]} ≠ <cu-shop-${slug}`) }
	}
	finish(bad)
})

test('每个 :prop 名在该件 catalog props[].kebab 里（含 mixin）', () => {
	const bad = []
	for (const f of files) {
		const entry = catalog.components[f.replace(/\.uvue\.txt$/, '')]
		if (!entry) { continue }
		const allow = new Set((entry.props || []).map((p) => p.kebab))
		for (const m of read(f).matchAll(/ :([a-z][a-z0-9-]*)="/g)) {
			propTotal++
			if (!allow.has(m[1])) { bad.push(`${f}：:prop ${m[1]} 不在 props[].kebab`) }
		}
	}
	finish(bad)
})

test('每个 @event 名在该件 catalog events[].kebab 里', () => {
	const bad = []
	for (const f of files) {
		const entry = catalog.components[f.replace(/\.uvue\.txt$/, '')]
		if (!entry) { continue }
		const allow = new Set((entry.events || []).map((e) => e.kebab))
		for (const m of read(f).matchAll(/ @([a-z][a-z0-9-]*)="/g)) {
			eventTotal++
			if (!allow.has(m[1])) { bad.push(`${f}：@event ${m[1]} 不在 events[].kebab`) }
		}
	}
	finish(bad)
})

test('出现的 mock<X> 在 index.uts / nested.uts 里有 export function', () => {
	const bad = []
	const exported = new Set()
	for (const src of [fs.readFileSync(MOCK_INDEX, 'utf8'), fs.readFileSync(MOCK_NESTED, 'utf8')]) {
		for (const m of src.matchAll(/export function (mock[A-Z][A-Za-z0-9]*)/g)) { exported.add(m[1]) }
	}
	for (const f of files) {
		for (const m of read(f).matchAll(/mock[A-Z][A-Za-z0-9]*/g)) {
			if (!exported.has(m[0])) { bad.push(`${f}：${m[0]}() 无 export function`) }
		}
	}
	finish(bad)
})

test('片段不联网、不打日志', () => {
	const bad = []
	const banned = ['console.', 'uni.request', 'http://', 'https://']
	for (const f of files) {
		const src = read(f)
		for (const b of banned) {
			if (src.includes(b)) { bad.push(`${f}：含 ${b}`) }
		}
	}
	finish(bad)
})

after(() => {
	console.log(`SNIPPETS files=${files.length} tags=${tagTotal} props=${propTotal} events=${eventTotal} fail=${failTotal}`)
})
