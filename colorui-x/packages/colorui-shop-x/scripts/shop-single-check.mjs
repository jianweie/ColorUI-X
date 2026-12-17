// Shop 单件门（R0-4）：4 条规则，保证单件包可独立安装。
// R1 兄弟 cu-shop-* 标签 / R2 兄弟 import / R3 共享代码只走包内相对路径 / R4 禁写 @/uni_modules/。
// 输出 SINGLE components=<n> rules=4 violations=<n>。
// 扩展（R0-8）：--dir <包根> 扫单件包（<包根>/components/*/*.uvue）；
//              --readme <路径> 扫描基础件引用并把「依赖的基础件」段写回 README（幂等）。
import fs from 'node:fs'
import path from 'node:path'

const HERE = import.meta.dirname
const SHOP = path.resolve(HERE, '..')
const ROOT = path.resolve(SHOP, '..', '..', '..')
const SHARED = ['/store/', '/utils/', '/locale/', '/theme/']

const argv = process.argv.slice(2)
const valueOf = (name) => {
	const i = argv.indexOf(name)
	return i >= 0 && i + 1 < argv.length ? argv[i + 1] : ''
}
const DIR = valueOf('--dir')
const README = valueOf('--readme')
const SCAN_ROOT = DIR != ''
	? path.resolve(DIR)
	: process.env.CUX_DIST_DIR
		? path.resolve(process.env.CUX_DIST_DIR)
		: path.resolve(ROOT, '..', '_artifacts', 'dist', 'uni_modules')
const COMP_DIRS = DIR != ''
	? [path.join(SCAN_ROOT, 'components')]
	: fs.existsSync(SCAN_ROOT)
		? fs.readdirSync(SCAN_ROOT, { withFileTypes: true })
			.filter((ent) => ent.isDirectory() && /^cu-shop-/.test(ent.name))
			.map((ent) => path.join(SCAN_ROOT, ent.name, 'components'))
		: []

function stripComments(src) {
	return src
		.replace(/<!--[\s\S]*?-->/g, '')
		.replace(/\/\*[\s\S]*?\*\//g, '')
		.replace(/(^|[^:])\/\/.*$/gm, '$1')
}

function blocks(src, tag) {
	const out = []
	const re = new RegExp('<' + tag + '[^>]*>([\\s\\S]*?)</' + tag + '>', 'g')
	let m
	while ((m = re.exec(src)) != null) { out.push(m[1]) }
	return out.join('\n')
}

const files = []

for (const COMP_DIR of COMP_DIRS) {
	if (!fs.existsSync(COMP_DIR)) { continue }
	for (const ent of fs.readdirSync(COMP_DIR, { withFileTypes: true })) {
		if (!ent.isDirectory() || !/^cu-shop-/.test(ent.name)) { continue }
		const dir = path.join(COMP_DIR, ent.name)
		const main = path.join(dir, ent.name + '.uvue')
		if (fs.existsSync(main)) { files.push(main) }
	}
}
files.sort()

const violations = []
for (const file of files) {
	const rel = path.relative(SCAN_ROOT, file).replaceAll('\\', '/')
	const src = fs.readFileSync(file, 'utf8')
	const template = stripComments(src.split('<script')[0])
	const script = stripComments(blocks(src, 'script'))
	const all = stripComments(src)

	for (const m of template.matchAll(/<\/?cu-shop-[a-z0-9-]+/g)) {
		violations.push(`R1 ${rel}: 模板出现兄弟组件标签 ${m[0]}`)
	}

	for (const m of script.matchAll(/from\s+['"]([^'"]+)['"]/g)) {
		const spec = m[1]
		if (spec.includes('cu-shop-') && (spec.startsWith('.') || spec.startsWith('/'))) {
			violations.push(`R2 ${rel}: 跨件 import ${spec}`)
		}
		if (!spec.startsWith('.') && SHARED.some((seg) => spec.includes(seg))) {
			violations.push(`R3 ${rel}: 共享代码不是相对路径 ${spec}`)
		}
	}

	if (all.includes('@/uni_modules/')) {
		violations.push(`R4 ${rel}: 出现 @/uni_modules/ 路径`)
	}
}

const baseComponents = () => {
	const out = new Set()
	const walk = (dir) => {
		for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
			const p = path.join(dir, ent.name)
			if (ent.isDirectory()) { walk(p) } else if (ent.name.endsWith('.uvue')) {
				const src = stripComments(fs.readFileSync(p, 'utf8'))
				for (const m of src.matchAll(/<\/?(cu-[a-z0-9-]+)/g)) {
					if (!m[1].startsWith('cu-shop-')) { out.add(m[1]) }
				}
				for (const m of src.matchAll(/colorui-x\/components\/([a-z0-9-]+)\//g)) {
					if (!m[1].startsWith('cu-shop-')) { out.add(m[1]) }
				}
			}
		}
	}
	for (const COMP_DIR of COMP_DIRS) {
		if (fs.existsSync(COMP_DIR)) { walk(COMP_DIR) }
	}
	return [...out].sort()
}

const writeReadmeDeps = () => {
	const deps = baseComponents()
	const lines = [
		'<!-- deps:start -->',
		'## 依赖的基础件',
		'',
		'- `colorui-x`：基础 UI 组件库，必须先安装（`uni_modules.dependencies` 已声明）。',
		deps.length > 0
			? '- 基础组件：' + deps.map((n) => '`' + n + '`').join('、')
			: '- 基础组件：无（本件不引用 colorui-x 组件）。',
		'<!-- deps:end -->'
	]
	const block = lines.join('\n')
	let text = fs.existsSync(README) ? fs.readFileSync(README, 'utf8') : ''
	const re = /<!-- deps:start -->[\s\S]*?<!-- deps:end -->/
	text = re.test(text) ? text.replace(re, block) : text.replace(/\s*$/, '') + '\n\n' + block + '\n'
	fs.writeFileSync(README, text, 'utf8')
	console.log(`README deps=${deps.length} path=${path.relative(process.cwd(), README).replaceAll('\\', '/')}`)
}

if (README != '') { writeReadmeDeps() }

for (const v of violations) { console.log('FAIL ' + v) }
console.log(`SINGLE components=${files.length} rules=4 violations=${violations.length}`)
process.exit(violations.length === 0 ? 0 : 1)
