// Shop 字段总表生成器（R0-4）：把 docs/01-交付与接入/电商数据字典.md 字节复制到包内 FIELDS.md。
// 只写生成物，不改真源；输出 FIELDS entities=<n> nested=<n> fields=<n>。
import fs from 'node:fs'
import path from 'node:path'

const HERE = import.meta.dirname
const SHOP = path.resolve(HERE, '..')
const ROOT = path.resolve(SHOP, '..', '..', '..')
const SRC = path.join(ROOT, '..', 'docs', '01-交付与接入', '电商数据字典.md')
const DEST = path.join(SHOP, 'FIELDS.md')

const buf = fs.readFileSync(SRC)
const lines = buf.toString('utf8').split(/\r?\n/)

let part = ''
let inSection = false
let entities = 0
let nested = 0
let fields = 0

for (const line of lines) {
	if (line.startsWith('## ')) {
		part = line.includes('核心实体') ? 'core'
			: line.includes('轻量实体') ? 'light'
				: line.includes('嵌套类型') ? 'nested'
					: 'other'
		inSection = false
		continue
	}
	if (line.startsWith('### ')) {
		const title = line.slice(4).trim()
		if (part === 'core' || part === 'light') {
			inSection = /^Shop[A-Za-z0-9]+$/.test(title)
			if (inSection) { entities++ }
		} else if (part === 'nested') {
			inSection = title.startsWith('嵌套 ')
			if (inSection) { nested++ }
		} else {
			inSection = false
		}
		continue
	}
	if (!inSection || !line.startsWith('|')) { continue }
	if (/^\|\s*字段\s*\|/.test(line)) { continue }
	if (/^\|[\s\-|]+\|$/.test(line) && line.includes('---')) { continue }
	const cells = line.split('|').slice(1, -1).map((c) => c.trim())
	if (cells.length !== 7) { continue }
	const field = cells[0].replace(/`/g, '').trim()
	if (field.includes('.') || field.includes('[]')) { continue }
	fields++
}

const tmp = DEST + '.tmp'
fs.mkdirSync(path.dirname(DEST), { recursive: true })
fs.writeFileSync(tmp, buf)
fs.renameSync(tmp, DEST)

console.log(`FIELDS entities=${entities} nested=${nested} fields=${fields}`)
