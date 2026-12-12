// Shop 结构门（R0-4）：每件组件查 6 项，并反向查每个演示页都有对应组件目录。
// 默认模式输出「覆盖 <n>/90」并以 0 退出；--strict 要求 n=90 且反向检查零失败，否则退出 1。
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const SHOP = path.join(ROOT, 'colorui-x', 'uni_modules', 'colorui-shop')
const COMP = path.join(SHOP, 'components')
const PAGES = path.join(ROOT, 'colorui-x', 'pages', 'shop')
const DOCS = path.join(ROOT, '..', 'docs', '03-规则与台账', '电商组件文档.d')
const REGISTRY = path.join(ROOT, '..', 'docs', '03-规则与台账', '电商组件登记册.d')
const LIMITS = path.join(SHOP, 'limits.d')
const strict = process.argv.includes('--strict')
// 反向检查的豁免：这两页是索引与试玩台，不是某件组件的演示页，永远不可能有同名组件目录。
const INFRA_PAGES = new Set(['hub.uvue', 'playground.uvue'])

const exists = (file) => fs.existsSync(file)
const compDirs = exists(COMP)
	? fs.readdirSync(COMP, { withFileTypes: true })
		.filter((ent) => ent.isDirectory() && ent.name.startsWith('cu-shop-'))
		.map((ent) => ent.name)
		.sort()
	: []

const fails = []
let covered = 0
const known = new Set()
for (const dir of compDirs) {
	const slug = dir.slice('cu-shop-'.length)
	known.add(slug)
	const checks = [
		['目录名', /^cu-shop-[a-z][a-z0-9-]*$/.test(dir)],
		['主文件同名', exists(path.join(COMP, dir, dir + '.uvue'))],
		['演示页', exists(path.join(PAGES, slug + '.uvue'))],
		['文档片段', exists(path.join(DOCS, slug + '.md'))],
		['登记片段', exists(path.join(REGISTRY, slug + '.md'))],
		['限制片段', exists(path.join(LIMITS, slug + '.md'))]
	]
	const bad = checks.filter(([, ok]) => !ok)
	if (bad.length === 0) { covered++ }
	else { fails.push(dir + '：缺 ' + bad.map(([name]) => name).join(' / ')) }
}

let reverseFail = 0
if (exists(PAGES)) {
	for (const ent of fs.readdirSync(PAGES, { withFileTypes: true })) {
		if (!ent.isFile() || !ent.name.endsWith('.uvue')) { continue }
		if (INFRA_PAGES.has(ent.name)) { continue }
		const slug = ent.name.replace(/\.uvue$/, '')
		if (!known.has(slug)) {
			reverseFail++
			fails.push('演示页 ' + ent.name + '：没有同名组件目录')
		}
	}
}

for (const f of fails) { console.log('FAIL ' + f) }
console.log(`覆盖 ${covered}/90`)
if (strict && (covered !== 90 || reverseFail > 0)) { process.exit(1) }
process.exit(0)