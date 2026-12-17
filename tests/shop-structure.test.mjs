// Shop 结构门（R0-4）：每件组件查 6 项，并反向查每个演示页都有对应组件目录。
// 两个分包合计须覆盖 90 件，且所有组件演示页均有对应组件。
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const PACKAGES = ['shop', 'shop-order'].map((name) => path.join(ROOT, 'colorui-x', 'pages', name))
const DOCS = path.join(ROOT, '..', 'docs', '03-规则与台账', '电商组件文档.d')
const REGISTRY = path.join(ROOT, '..', 'docs', '03-规则与台账', '电商组件登记册.d')
const LIMITS = path.join(ROOT, 'colorui-x', 'packages', 'colorui-shop-x', 'limits.d')
// 反向检查的豁免：这两页是索引与试玩台，不是某件组件的演示页，永远不可能有同名组件目录。
const INFRA_PAGES = new Set(['index.uvue', 'playground.uvue'])

const exists = (file) => fs.existsSync(file)
const fails = []
let covered = 0
const seen = new Set()
for (const pages of PACKAGES) {
	const comp = path.join(pages, 'components')
	const known = new Set()
	for (const ent of fs.readdirSync(comp, { withFileTypes: true })) {
		if (!ent.isDirectory() || !ent.name.startsWith('cu-shop-')) { continue }
		const dir = ent.name
		const slug = dir.slice('cu-shop-'.length)
		known.add(slug)
		const checks = [
			['目录名', /^cu-shop-[a-z][a-z0-9-]*$/.test(dir)],
			['主文件同名', exists(path.join(comp, dir, dir + '.uvue'))],
			['演示页', exists(path.join(pages, slug + '.uvue'))],
			['文档片段', exists(path.join(DOCS, slug + '.md'))],
			['登记片段', exists(path.join(REGISTRY, slug + '.md'))],
			['限制片段', exists(path.join(LIMITS, slug + '.md'))]
		]
		const bad = checks.filter(([, ok]) => !ok)
		if (seen.has(slug)) { fails.push(dir + '：在多个分包重复登记') }
		else if (bad.length === 0) { covered++ }
		else { fails.push(dir + '：缺 ' + bad.map(([name]) => name).join(' / ')) }
		seen.add(slug)
	}
	for (const ent of fs.readdirSync(pages, { withFileTypes: true })) {
		if (!ent.isFile() || !ent.name.endsWith('.uvue')) { continue }
		if (INFRA_PAGES.has(ent.name)) { continue }
		const slug = ent.name.replace(/\.uvue$/, '')
		if (!known.has(slug)) {
			fails.push('演示页 ' + path.join(path.basename(pages), ent.name) + '：没有同名组件目录')
		}
	}
}

for (const f of fails) { console.log('FAIL ' + f) }
console.log(`覆盖 ${covered}/90`)
process.exit(covered === 90 && fails.length === 0 ? 0 : 1)
