// Shop 路由重建（R0-4）：删除 pages.json 里旧的 pages/shop/ 条目，按
// hub → playground → probe → 组件 slug 升序 → scene 升序 重建并插到 pages 数组末尾。
// 写后自跑 _pages_json_check.mjs；失败用写入前的内存字符串回滚。输出 ROUTES shop=<n> total=<n>。
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const HERE = import.meta.dirname
const SHOP = path.resolve(HERE, '..')
const ROOT = path.resolve(SHOP, '..', '..', '..')
const PAGES = process.env.SHOP_PAGES_FILE
	? path.resolve(process.env.SHOP_PAGES_FILE)
	: path.join(ROOT, 'colorui-x', 'pages.json')
const PAGES_DIR = path.join(ROOT, 'colorui-x', 'pages', 'shop')
const ORDER_PAGES_DIR = path.join(ROOT, 'colorui-x', 'pages', 'shop-order')
const REGISTRY_DIR = path.join(ROOT, '..', 'docs', '03-规则与台账', '电商组件登记册.d')
const CHECK = path.join(ROOT, '..', 'docs', '04-测试与验收', '实测记录', '_pages_json_check.mjs')

export function stripComments(src) {
	let out = ''
	let quote = ''
	let esc = false
	for (let i = 0; i < src.length; i++) {
		const c = src[i]
		if (quote !== '') {
			out += c
			if (esc) { esc = false }
			else if (c === '\\') { esc = true }
			else if (c === quote) { quote = '' }
			continue
		}
		if (c === '"') { quote = c; out += c; continue }
		if (c === '/' && src[i + 1] === '/') {
			while (i < src.length && src[i] !== '\n') { i++ }
			if (i < src.length) { out += '\n' }
			continue
		}
		out += c
	}
	return out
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
		if (c === '"') { quote = c; continue }
		if (c === '/' && src[i + 1] === '/') {
			while (i < src.length && src[i] !== '\n') { i++ }
			continue
		}
		if (c === left) { depth++ }
		else if (c === right) {
			depth--
			if (depth === 0) { return i }
		}
	}
	return -1
}

export function findPagesBounds(raw) {
	const key = raw.indexOf('"pages"')
	if (key < 0) { throw new Error('pages.json 未找到 "pages" 键') }
	const open = raw.indexOf('[', key)
	if (open < 0) { throw new Error('pages.json 的 pages 不是数组') }
	let depth = 0
	let quote = ''
	let esc = false
	for (let i = open; i < raw.length; i++) {
		const c = raw[i]
		if (quote !== '') {
			if (esc) { esc = false }
			else if (c === '\\') { esc = true }
			else if (c === quote) { quote = '' }
			continue
		}
		if (c === '"') { quote = c; continue }
		if (c === '/' && raw[i + 1] === '/') {
			while (i < raw.length && raw[i] !== '\n') { i++ }
			continue
		}
		if (c === '[') { depth++ }
		else if (c === ']') {
			depth--
			if (depth === 0) { return { open, close: i } }
		}
	}
	throw new Error('pages.json 的 pages 数组未闭合')
}

function prevSignificant(text, pos) {
	let i = pos - 1
	while (i >= 0) {
		while (i >= 0 && /\s/.test(text[i])) { i-- }
		if (i < 0) { return -1 }
		const lineStart = text.lastIndexOf('\n', i) + 1
		const line = text.slice(lineStart, i + 1)
		if (line.trimStart().startsWith('//')) { i = lineStart - 1; continue }
		return i
	}
	return -1
}

function nextSignificant(text, pos) {
	let i = pos
	while (i < text.length) {
		while (i < text.length && /\s/.test(text[i])) { i++ }
		if (text[i] === '/' && text[i + 1] === '/') {
			while (i < text.length && text[i] !== '\n') { i++ }
			continue
		}
		return i
	}
	return -1
}

// 定位 shop 标记块的实际替换范围：连带外层 `// #ifndef MP-WEIXIN` / `// #endif` 一起。
// 2026-11-01 拆包后块被条件编译包着，只删 start..end 会留下孤立的一对注释行。
function findMarkerRange(raw) {
	const mStart = raw.indexOf('// #shop-routes:start')
	if (mStart < 0) { return null }
	const mEnd = raw.indexOf('// #shop-routes:end', mStart)
	if (mEnd < 0) { return null }
	let start = raw.lastIndexOf('\n', mStart) + 1
	let end = raw.indexOf('\n', mEnd)
	end = end < 0 ? raw.length : end + 1

	let k = start - 1
	while (k >= 0) {
		const ls = raw.lastIndexOf('\n', k - 1) + 1
		const line = raw.slice(ls, k)
		if (line.trim() === '') { k = ls - 1; continue }
		if (/^\s*\/\/\s*#ifndef\s+MP-WEIXIN\s*$/.test(line)) { start = ls }
		break
	}
	let k2 = end
	while (k2 < raw.length) {
		const le = raw.indexOf('\n', k2)
		const line = raw.slice(k2, le < 0 ? raw.length : le)
		if (line.trim() === '') { k2 = le < 0 ? raw.length : le + 1; continue }
		if (/^\s*\/\/\s*#endif\s*$/.test(line)) { end = le < 0 ? raw.length : le + 1 }
		break
	}
	return { start, end }
}

function removeShopEntries(inner) {
	let out = inner
	for (let guard = 0; guard < 2000; guard++) {
		const m = /"path"\s*:\s*"pages\/(?:shop|shop-order)\//.exec(out)
		if (!m) { break }
		const start = out.lastIndexOf('{', m.index)
		if (start < 0) { break }
		const end = matchPair(out, start, '{', '}')
		if (end < 0) { break }
		const next = nextSignificant(out, end + 1)
		if (next >= 0 && out[next] === ',') {
			out = out.slice(0, start) + out.slice(next + 1)
		} else {
			const prev = prevSignificant(out, start)
			out = out.slice(0, start) + out.slice(end + 1)
			if (prev >= 0 && out[prev] === ',') {
				out = out.slice(0, prev) + out.slice(prev + 1)
			}
		}
	}
	return out
}

function trimTrailingComma(inner) {
	const last = prevSignificant(inner, inner.length)
	if (last >= 0 && inner[last] === ',') {
		return inner.slice(0, last) + inner.slice(last + 1)
	}
	return inner
}

// probe 下的页面（index / type-probe / 后续新增）按固定标题映射，未登记的用文件名兜底
function probeTitle(name) {
	if (name === 'index') { return 'Shop · P0 探针' }
	if (name === 'type-probe') { return 'Shop 类型探针' }
	return 'Shop 探针 · ' + name
}

function registryTitle(slug) {
	const file = path.join(REGISTRY_DIR, slug + '.md')
	if (!fs.existsSync(file)) { return slug }
	for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
		if (line.startsWith('# ')) { return line.slice(2).trim() }
	}
	return slug
}

export function collectRoutes() {
	const collect = (root, prefix, family) => {
		const files = []
		const walk = (dir) => {
			for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
				const p = path.join(dir, ent.name)
				if (ent.isDirectory()) {
					if (ent.name === 'components') { continue }
					walk(p)
					continue
				}
				if (ent.name.endsWith('.uvue')) { files.push(path.relative(root, p).replaceAll('\\', '/')) }
			}
		}
		if (fs.existsSync(root)) { walk(root) }
		const routes = { hub: [], playground: [], probe: [], components: [], scenes: [] }
		for (const rel of files) {
			const slug = rel.replace(/\.uvue$/, '')
			const basename = slug.split('/').at(-1)
			const routePath = prefix + '/' + slug
			if (rel === 'hub.uvue' && family === 'shop') {
				routes.hub.push({ path: routePath, title: 'Shop · 组件目录' })
			} else if (rel === 'playground.uvue' && family === 'shop') {
				routes.playground.push({ path: routePath, title: 'Shop · 试玩台' })
			} else if (rel.startsWith('probe/') && family === 'shop') {
				routes.probe.push({ path: routePath, title: probeTitle(basename) })
			} else if (rel.startsWith('scene/')) {
				routes.scenes.push({ path: routePath, title: 'Shop 场景 · ' + basename })
			} else if (!rel.includes('/')) {
				routes.components.push({ path: routePath, title: 'Shop · ' + registryTitle(basename) })
			}
		}
		routes.components.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0))
		routes.scenes.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0))
		return routes
	}
	const shop = collect(PAGES_DIR, 'pages/shop', 'shop')
	const order = collect(ORDER_PAGES_DIR, 'pages/shop-order', 'order')
	return [...shop.hub, ...shop.playground, ...shop.probe, ...shop.components, ...order.components, ...shop.scenes, ...order.scenes]
}

function formatEntry(route) {
	return '\t\t{\n\t\t\t"path": ' + JSON.stringify(route.path) + ',\n\t\t\t"style": {\n\t\t\t\t"navigationBarTitleText": ' + JSON.stringify(route.title) + '\n\t\t\t}\n\t\t}'
}

function splicePages(raw, routes) {
	const entries = routes.map(formatEntry).join(',\n')
	// 块后面还有尾部主包页（theme / locale / integrate / readme-example），所以块内最后一条也要带逗号。
	// 条件编译包裹也由脚本生成：pages 数组在微信视图里只留主包 5 页，分包页必须整体落在 #ifndef MP-WEIXIN 内。
	const blockText = '\t\t// #ifndef MP-WEIXIN\n\t\t// #shop-routes:start（生成物，手改即缺陷）\n' + (entries ? entries + ',' : '') + '\n\t\t// #shop-routes:end\n\t\t// #endif\n'

	// 2026-11-01 拆包后：shop 块在 pages 数组中间（后面还有尾部主包页），位置固定，改为原位替换。
	// 仍按「删完再插到数组末尾」会把它顶到尾部主包页之后，破坏尾逗号与条件编译包裹。
	const range = findMarkerRange(raw)
	if (range) {
		return raw.slice(0, range.start) + blockText + raw.slice(range.end)
	}

	// 首次生成（文件里还没有标记块）时仍走老路：清块外残留的 shop 条目，再插到 pages 数组末尾
	const bounds = findPagesBounds(raw)
	const inner = raw.slice(bounds.open + 1, bounds.close)
	let head = trimTrailingComma(removeShopEntries(inner)).replace(/\s+$/, '')
	const last = prevSignificant(head, head.length)
	if (last >= 0 && head[last] !== ',') {
		head = head.slice(0, last + 1) + ',' + head.slice(last + 1)
	}
	return raw.slice(0, bounds.open + 1) + head + '\n' + blockText.replace(/\n$/, '') + '\n\t' + raw.slice(bounds.close)
}

function writeReplace(file, content) {
	const tmp = file + '.tmp'
	fs.writeFileSync(tmp, content)
	fs.renameSync(tmp, file)
}

// 分包段同步（2026-11-02 R13-1 补）：pages.json 的 `subPackages` 里 `root: pages/shop` 那一块
// 是手写生成的，与本脚本维护的 `pages` 数组是两份登记。只改 `pages` 不同步这里，删页面后会留下
// `微信有、分包没有` 的幽灵条目（删 probe 时实测命中），`_pages_json_check.mjs` 会判红。
// 口径：以本脚本的 routes 为唯一真源，整块重写相对路径与标题，顺序与 `pages` 数组一致。
export function spliceShopSubPackage(raw, routes) {
	const rootKey = '"root": "pages/shop"'
	const rootAt = raw.indexOf(rootKey)
	if (rootAt < 0) { return raw }
	const pagesKey = raw.indexOf('"pages"', rootAt)
	if (pagesKey < 0) { return raw }
	const open = raw.indexOf('[', pagesKey)
	if (open < 0) { return raw }
	const close = matchPair(raw, open, '[', ']')
	if (close < 0) { return raw }

	const lines = routes.filter((r) => r.path.startsWith('pages/shop/')).map((r) => {
		const rel = r.path.slice('pages/shop/'.length)
		return '\t\t\t\t{ "path": ' + JSON.stringify(rel) + ', "style": { "navigationBarTitleText": ' + JSON.stringify(r.title) + ' } }'
	})
	const inner = lines.length ? '\n' + lines.join(',\n') + '\n\t\t\t' : ''
	return raw.slice(0, open + 1) + inner + raw.slice(close)
}

export function main() {
	const original = fs.readFileSync(PAGES, 'utf8')
	const routes = collectRoutes()
	const next = spliceShopSubPackage(splicePages(original, routes), routes)
	const jsonCheck = JSON.parse(stripComments(next))
	if (!Array.isArray(jsonCheck.pages)) { throw new Error('重建后 pages 不是数组') }

	writeReplace(PAGES, next)
	const wanted = routes.map((r) => r.path)
	const check = spawnSync(process.execPath, [CHECK, PAGES, ...wanted], { cwd: ROOT, encoding: 'utf8' })
	if (check.stdout) { process.stdout.write(check.stdout) }
	if (check.stderr) { process.stderr.write(check.stderr) }
	if (check.status !== 0) {
		writeReplace(PAGES, original)
		console.log('FAIL routes: _pages_json_check 未通过，已回滚 pages.json')
		process.exit(1)
	}
	const m = (check.stdout ?? '').match(/PARSE OK pages=(\d+)/)
	const total = m ? Number(m[1]) : jsonCheck.pages.length
	console.log(`ROUTES shop=${routes.length} total=${total}`)
}

const invoked = process.argv[1] ? path.resolve(process.argv[1]) : ''
if (invoked.toLowerCase() === path.resolve(fileURLToPath(import.meta.url)).toLowerCase()) {
	main()
}
