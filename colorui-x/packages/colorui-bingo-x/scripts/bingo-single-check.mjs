// 单件包门禁（方案 §2.9 四条硬规则 + 与源码比对）。
//   node colorui-x/packages/colorui-bingo-x/scripts/bingo-single-check.mjs
// 先跑 bingo:dist 生成 dist/uni_modules/，再跑本脚本；有违规退出码 1。
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const SRC = path.resolve(HERE, '..')
const ROOT = path.resolve(SRC, '../../..')
const SOURCE = path.join(ROOT, 'colorui-x', 'pages', 'bingo')
// CUX_DIST_DIR 与 bingo-dist.mjs 同一变量（三库统一）；BINGO_SINGLE_DIST 保留给历史取证脚本。
const distOverride = process.env.CUX_DIST_DIR || process.env.BINGO_SINGLE_DIST
const DIST = distOverride
	? path.resolve(distOverride)
	: path.join(ROOT, 'dist', 'uni_modules')

if (!fs.existsSync(DIST)) {
	console.error('[x] 找不到 ' + DIST + '；先运行 npm run bingo:dist')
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
const sameBytes = (a, b) => {
	if (!fs.existsSync(b)) { return false }
	return Buffer.compare(fs.readFileSync(a), fs.readFileSync(b)) == 0
}

const hits = []
const bump = (pkg, rule, detail) => hits.push({ pkg, rule, detail })
const stat = { P: 0, R1: 0, R2: 0, R3: 0, R4: 0, C: 0 }

const names = fs.readdirSync(DIST, { withFileTypes: true })
	.filter((d) => d.isDirectory() && /^cu-bingo-[a-z0-9-]+$/.test(d.name))
	.map((d) => d.name)
	.sort()
if (names.length == 0) {
	console.error('[x] ' + DIST + ' 下没有 cu-bingo-* 包')
	process.exit(1)
}

for (const name of names) {
	const pkgDir = path.join(DIST, name)
	const pkgJson = path.join(pkgDir, 'package.json')
	if (!fs.existsSync(pkgJson)) { bump(name, 'P', '缺 package.json'); continue }
	const pkg = readJson(pkgJson)
	stat.P += 1
	if (pkg.id != name || pkg.name != name) { bump(name, 'P', 'package.json 的 id/name 与目录不一致') }
	const srcVersion = readJson(path.join(SRC, 'package.json')).version
	stat.P += 1
	if (pkg.version != srcVersion) { bump(name, 'P', '版本未锁步：' + pkg.version + ' != ' + srcVersion) }

	const compRoot = path.join(pkgDir, 'components')
	const compDirs = fs.existsSync(compRoot)
		? fs.readdirSync(compRoot, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
		: []
	stat.P += 1
	if (compDirs.length != 1 || compDirs[0] != name) {
		bump(name, 'P', 'components/ 下必须且只能有本件目录：' + JSON.stringify(compDirs))
		continue
	}
	const compFile = path.join(compRoot, name, name + '.uvue')
	stat.P += 1
	if (!fs.existsSync(compFile)) { bump(name, 'P', '缺组件入口 ' + name + '.uvue'); continue }

	const src = fs.readFileSync(compFile, 'utf8')
	const template = blocks(src, 'template').replace(/<!--[\s\S]*?-->/g, '')
	const script = blocks(src, 'script')
	const style = blocks(src, 'style')

	const tagRe = /<\/?(cu-bingo-[a-z0-9-]+)/g
	let m
	while ((m = tagRe.exec(template)) != null) {
		stat.R1 += 1
		if (m[1] != name) { bump(name, 'R1', '模板引用兄弟件 <' + m[1] + '>') }
	}

	for (const spec of specifiers(script).concat(specifiers(style))) {
		stat.R1 += 1
		stat.R2 += 1
		if (/cu-bingo-/.test(spec) && !spec.includes('/components/' + name + '/')) {
			bump(name, 'R1', 'import 引用兄弟件：' + spec)
		}
		if (spec.includes('@/uni_modules/colorui-bingo-x')) {
			bump(name, 'R2', '指向全量包的路径：' + spec)
		}
		if (/^\.\.\/\.\.\/(types\.uts|utils\/|theme\/|store\/)/.test(spec)) {
			const target = path.resolve(path.join(compRoot, name), spec)
			if (!fs.existsSync(target)) { bump(name, 'R2', '共享路径不存在：' + spec) }
		}
		if (/colorui-x/.test(spec)) {
			stat.R3 += 1
			if (!spec.startsWith('../../../colorui-x/') && !spec.startsWith('@/uni_modules/colorui-x/')) {
				bump(name, 'R3', '基础件路径不是 ../../../colorui-x/ 或宿主别名 @/uni_modules/colorui-x/：' + spec)
			}
		}
	}

	const staticRe = /(?:\.\.\/)+static\/([A-Za-z0-9_./-]+\.(?:png|jpe?g|gif|webp|svg))/g
	while ((m = staticRe.exec(template + '\n' + script + '\n' + style)) != null) {
		stat.R4 += 1
		const target = path.resolve(path.join(compRoot, name), '../../static/' + m[1])
		if (!fs.existsSync(target)) { bump(name, 'R4', 'static 引用不闭合：../../static/' + m[1]) }
	}

	for (const rel of walkFiles(compRoot)) {
		stat.C += 1
		if (!sameBytes(path.join(compRoot, rel), path.join(SOURCE, 'components', rel))) {
			bump(name, 'C', '组件文件与源码不一致：components/' + rel)
		}
	}
	const sharedFiles = ['types.uts']
	for (const dir of ['utils', 'store', 'theme']) {
		const abs = path.join(pkgDir, dir)
		if (fs.existsSync(abs)) {
			for (const rel of walkFiles(abs)) { sharedFiles.push(dir + '/' + rel) }
		}
	}
	for (const rel of sharedFiles) {
		stat.C += 1
		if (!sameBytes(path.join(pkgDir, rel), path.join(SOURCE, rel))) {
			bump(name, 'C', '共享文件与源码不一致：' + rel)
		}
	}
	for (const dir of ['utils', 'store', 'theme']) {
		const srcDir = path.join(SOURCE, dir)
		if (!fs.existsSync(srcDir)) { continue }
		for (const rel of walkFiles(srcDir)) {
			stat.C += 1
			if (!fs.existsSync(path.join(pkgDir, dir, rel))) {
				bump(name, 'C', '共享文件漏拷：' + dir + '/' + rel)
			}
		}
	}
}

const ruleName = { P: 'P 包元信息', R1: 'R1 兄弟件引用', R2: 'R2 共享/全量路径', R3: 'R3 基础件路径', R4: 'R4 static 闭合', C: 'C 字节一致性' }
console.log('扫描 ' + names.length + ' 个单件包：' + names.join(', '))
for (const h of hits) { console.log(h.rule + ' ' + h.pkg + ': ' + h.detail) }
console.log('逐条读数：' + Object.keys(stat).map((k) => ruleName[k] + ' 检查 ' + stat[k] + ' 处').join('；'))
console.log('合计 V=' + hits.length)
process.exit(hits.length == 0 ? 0 : 1)
