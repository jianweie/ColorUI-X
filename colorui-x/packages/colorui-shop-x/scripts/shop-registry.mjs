// Shop 登记册生成器（R0-4）：拼接 docs/03-规则与台账/电商组件登记册.d/*.md 为 docs/03-规则与台账/电商组件登记册.md。
// 产物首行固定「生成物，手改即缺陷」；输出 REGISTRY components=<n>。
import fs from 'node:fs'
import path from 'node:path'

const HERE = import.meta.dirname
const SHOP = path.resolve(HERE, '..')
const ROOT = path.resolve(SHOP, '..', '..', '..')
// 文档已上移到仓库外（ColorUI 根 docs/）
const SRC_DIR = path.join(ROOT, '..', 'docs', '03-规则与台账', '电商组件登记册.d')
const OUT = path.join(ROOT, '..', 'docs', '03-规则与台账', '电商组件登记册.md')
const BANNER = '生成物，手改即缺陷'

const names = fs.existsSync(SRC_DIR)
	? fs.readdirSync(SRC_DIR, { withFileTypes: true })
		.filter((ent) => ent.isFile() && ent.name.endsWith('.md'))
		.map((ent) => ent.name)
		.sort()
	: []

const parts = []
let components = 0
for (const name of names) {
	const text = fs.readFileSync(path.join(SRC_DIR, name), 'utf8')
	parts.push(text.replace(/\s+$/, ''))
	for (const line of text.split(/\r?\n/)) {
		if (/^\|\s*`cu-shop-[a-z0-9-]+`\s*\|/.test(line)) { components++ }
	}
}

const body = [BANNER, '', parts.join('\n\n---\n\n'), ''].join('\n')
const tmp = OUT + '.tmp'
fs.mkdirSync(path.dirname(OUT), { recursive: true })
fs.writeFileSync(tmp, body)
fs.renameSync(tmp, OUT)

console.log(`REGISTRY components=${components}`)