// Shop 文档总表生成器（R0-4）：拼接 docs/03-规则与台账/电商组件文档.d/*.md 与包内 limits.d/*.md。
// 产物首行固定「生成物，手改即缺陷」；输出 DOCS components=<n> LIMITS limits=<n>。
import fs from 'node:fs'
import path from 'node:path'

const HERE = import.meta.dirname
const SHOP = path.resolve(HERE, '..')
const ROOT = path.resolve(SHOP, '..', '..', '..')
// 文档已上移到仓库外（ColorUI 根 docs/）
const DOC_DIR = path.join(ROOT, '..', 'docs', '03-规则与台账', '电商组件文档.d')
const LIMITS_DIR = path.join(SHOP, 'limits.d')
const DOC_OUT = path.join(ROOT, '..', 'docs', '01-交付与接入', '电商组件文档.md')
const LIMITS_OUT = path.join(SHOP, 'LIMITS.md')

const BANNER = '生成物，手改即缺陷'

function listFragments(dir) {
	if (!fs.existsSync(dir)) { return [] }
	return fs.readdirSync(dir, { withFileTypes: true })
		.filter((ent) => ent.isFile() && ent.name.endsWith('.md'))
		.map((ent) => ent.name)
		.sort()
}

function readFragments(dir, names) {
	return names.map((name) => fs.readFileSync(path.join(dir, name), 'utf8').replace(/\s+$/, ''))
}

function writeReplace(dest, content) {
	const tmp = dest + '.tmp'
	fs.mkdirSync(path.dirname(dest), { recursive: true })
	fs.writeFileSync(tmp, content)
	fs.renameSync(tmp, dest)
}

const docNames = listFragments(DOC_DIR)
const limitNames = listFragments(LIMITS_DIR)
const docs = readFragments(DOC_DIR, docNames)
const limits = readFragments(LIMITS_DIR, limitNames)

const docBody = [BANNER, '', docs.join('\n\n---\n\n'), ''].join('\n')
const limitsBody = [BANNER, '', limits.join('\n\n---\n\n'), ''].join('\n')

writeReplace(DOC_OUT, docBody)
writeReplace(LIMITS_OUT, limitsBody)

console.log(`DOCS components=${docNames.length} LIMITS limits=${limitNames.length}`)