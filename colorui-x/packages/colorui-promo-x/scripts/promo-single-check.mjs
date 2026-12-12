// 单件包门禁（方案 §3.4 四条硬规则）。
//   node colorui-x/uni_modules/colorui-promo-x/scripts/promo-single-check.mjs
// 先跑 promo:dist 生成 dist/uni_modules/，再跑本脚本；有违规退出码 1。
// 通过时输出固定一行：SINGLE OK packages=<n> violations=0
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const SRC = path.resolve(HERE, '..')
const ROOT = path.resolve(SRC, '../../..')
// CUX_DIST_DIR 可覆盖校验目录，与 promo-dist.mjs 的同一变量配套（测试用临时目录）。
const DIST = process.env.CUX_DIST_DIR
	? path.resolve(process.env.CUX_DIST_DIR)
	: path.join(ROOT, 'dist', 'uni_modules')
const PROBE = 'cu-promo-probe'

if (!fs.existsSync(DIST)) {
	console.error('[x] 找不到 ' + DIST + '；先运行 npm run promo:dist')
	process.exit(1)
}

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'))
const blocks = (src, tag) => {
	const out = []
	const re = new RegExp('<' + tag + '[^>]*>([\\s\\S]*?)</' + tag + '>', 'g')
	let m
	while ((m = re.exec(src)) != null) { out.push(m[1]) }
	return out.join('\n')
}
const specifiers = (code) => {
	const out = []
	const re = /(?:from\s*|@import\s*)['"]([^'"]+)['"]/g
	let m
	while ((m = re.exec(code)) != null) { out.push(m[1]) }
	return out
}
const walkFiles = (dir, base = dir) => {
	const out = []
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name)
		if (ent.isDirectory()) { out.push(...walkFiles(p, base)); continue }
		out.push(path.relative(base, p).replaceAll('\\', '/'))
	}
	return out
}

const hits = []
const bump = (pkg, reason) => hits.push({ pkg, reason })

const names = fs.readdirSync(DIST, { withFileTypes: true })
	.filter((d) => d.isDirectory() && /^cu-promo-[a-z0-9-]+$/.test(d.name))
	.map((d) => d.name)
	.sort()
if (names.length == 0) {
	console.error('[x] ' + DIST + ' 下没有 cu-promo-* 包')
	process.exit(1)
}

const srcVersion = readJson(path.join(SRC, 'package.json')).version

for (const name of names) {
	const pkgDir = path.join(DIST, name)
	const pkgJson = path.join(pkgDir, 'package.json')
	if (!fs.existsSync(pkgJson)) { bump(name, '缺 package.json'); continue }
	const pkg = readJson(pkgJson)
	if (pkg.id != name || pkg.name != name) { bump(name, 'package.json 的 id/name 与目录不一致') }
	if (pkg.version != srcVersion) { bump(name, '版本未锁步：' + pkg.version + ' != ' + srcVersion) }
	const deps = pkg.uni_modules && Array.isArray(pkg.uni_modules.dependencies) ? pkg.uni_modules.dependencies : []
	if (!deps.includes('colorui-x')) { bump(name, 'uni_modules.dependencies 缺 colorui-x') }
	if (pkg.uni_modules && Object.prototype.hasOwnProperty.call(pkg.uni_modules, 'platforms')) {
		bump(name, 'package.json 不应写 uni_modules.platforms')
	}

	const required = [
		'types.uts',
		'README.md',
		'PROPS.md',
		'LIMITS.md',
		'changelog.md',
		'LICENSE',
		'components/' + name + '/' + name + '.uvue',
		'examples/snippets/' + name + '.uvue.txt'
	]
	for (const rel of required) {
		if (!fs.existsSync(path.join(pkgDir, rel))) { bump(name, '必需文件缺失：' + rel) }
	}

	const compFile = path.join(pkgDir, 'components', name, name + '.uvue')
	if (fs.existsSync(compFile)) {
		const src = fs.readFileSync(compFile, 'utf8')
		const template = blocks(src, 'template').replace(/<!--[\s\S]*?-->/g, '')
		const script = blocks(src, 'script')
		const style = blocks(src, 'style')

		const tagRe = /<\/?(cu-promo-[a-z0-9-]+)/g
		let m
		while ((m = tagRe.exec(template)) != null) {
			if (m[1] != name) { bump(name, '模板引用兄弟件 <' + m[1] + '>') }
		}
		for (const spec of specifiers(script).concat(specifiers(style))) {
			if (/cu-promo-/.test(spec) && !spec.includes('/components/' + name + '/')) {
				bump(name, 'import 引用兄弟件：' + spec)
			}
		}
	}

	if (fs.existsSync(path.join(pkgDir, 'README.md'))) {
		const first = fs.readFileSync(path.join(pkgDir, 'README.md'), 'utf8').split(/\r?\n/)[0]
		if (!first.includes('二选一')) { bump(name, 'README 首行缺「二选一」提示') }
	}

	for (const rel of walkFiles(pkgDir)) {
		if (!/\.(md|json|uts|uvue|txt|scss)$/.test(rel)) { continue }
		const text = fs.readFileSync(path.join(pkgDir, rel), 'utf8')
		if (text.includes('@/uni_modules/colorui-promo-x')) { bump(name, '含指向全量包的路径：' + rel) }
	}
}

if (hits.length > 0) {
	for (const h of hits) { console.log('VIOLATION ' + h.pkg + ' ' + h.reason) }
	process.exit(1)
}
console.log('SINGLE OK packages=' + names.length + ' violations=0')
