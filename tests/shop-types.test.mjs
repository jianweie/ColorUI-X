// types.uts 与字典对账（R0-C3）：名字集 / 字段集与顺序 / 类型列 / 枚举注释 / 总数。
// 期望值全部现场解析 docs/01-交付与接入/电商数据字典.md，不在测试里手抄第二份字段表，避免两边一起写错。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.join(import.meta.dirname, '..')
const DICT = path.join(ROOT, '..', 'docs', '01-交付与接入', '电商数据字典.md')
const TYPES = path.join(ROOT, 'colorui-x', 'uni_modules', 'colorui-shop', 'types.uts')

function parseDict() {
	const lines = fs.readFileSync(DICT, 'utf8').split(/\r?\n/)
	const sections = []
	let cur = null
	let part = 'other'
	let inTable = false
	for (const line of lines) {
		if (line.startsWith('## ')) {
			part = line.includes('核心实体') ? 'core' : line.includes('轻量实体') ? 'light' : line.includes('嵌套类型') ? 'nested' : 'appendix'
			cur = null
			inTable = false
			continue
		}
		const h = line.match(/^### (.+)$/)
		if (h) {
			const title = h[1].trim()
			cur = part === 'core' || part === 'light'
				? { kind: 'entity', name: title, rows: [] }
				: part === 'nested' ? { kind: 'nested', name: title.replace(/^嵌套\s+/, ''), rows: [] } : null
			if (cur) sections.push(cur)
			inTable = false
			continue
		}
		if (!cur) continue
		if (/^\|[\s\-|]+\|$/.test(line) && line.includes('---')) { inTable = true; continue }
		if (!line.startsWith('|')) { inTable = false; continue }
		if (!inTable) continue
		const cells = line.split('|').slice(1, -1).map((c) => c.trim())
		if (cells.length !== 7) continue
		const strip = (s) => s.replace(/`/g, '').trim()
		const name = strip(cells[0])
		if (name === '字段') continue
		if (name.includes('.') || name.includes('[]')) continue
		cur.rows.push({ name, type: strip(cells[1]), enum: strip(cells[4]) })
	}
	return sections
}

function parseTypes(text) {
	const map = new Map()
	const re = /^export type (\w+) = \{\n([\s\S]*?)\n\}\n/gm
	let m
	while ((m = re.exec(text))) {
		const name = m[1]
		assert.ok(!map.has(name), `重复的 export type：${name}`)
		const rows = []
		for (const line of m[2].split('\n')) {
			const fm = line.match(/^\t([a-z][a-zA-Z0-9]*): ([^/\n]+?)(?: \/\/ (.*))?$/)
			assert.ok(fm, `types.uts 行无法解析：${name} / ${line}`)
			rows.push({ name: fm[1], type: fm[2].trim(), comment: fm[3] || '' })
		}
		map.set(name, rows)
	}
	return map
}

const dict = parseDict()
const dictEntities = dict.filter((s) => s.kind === 'entity')
const dictNested = dict.filter((s) => s.kind === 'nested')
const typesText = fs.readFileSync(TYPES, 'utf8')
const types = parseTypes(typesText)
const typeNames = [...types.keys()]
const dictAll = [...dictEntities, ...dictNested]

test('名字集合：95 个 export type = 字典 42 实体 + 53 嵌套', () => {
	assert.equal(dictEntities.length, 42)
	assert.equal(dictNested.length, 53)
	assert.equal((typesText.match(/^export type /gm) || []).length, 95)
	assert.equal(typeNames.length, 95)
	assert.deepEqual(new Set(typeNames), new Set(dictAll.map((s) => s.name)))
})

test('字段集：每个类型的字段名与顺序 = 字典该节', () => {
	for (const s of dictAll) {
		assert.ok(types.has(s.name), `types.uts 缺类型 ${s.name}`)
		assert.deepEqual(types.get(s.name).map((r) => r.name), s.rows.map((r) => r.name), `${s.name} 字段名或顺序不一致`)
	}
})

test('类型列：每个字段的 UTS 类型 = 字典「类型」列', () => {
	for (const s of dictAll) {
		const got = new Map(types.get(s.name).map((r) => [r.name, r.type]))
		for (const r of s.rows) assert.equal(got.get(r.name), r.type, `${s.name}.${r.name} 类型不一致`)
	}
})

test('枚举：标量枚举字段是 string，所有枚举字段带组名注释', () => {
	for (const s of dictAll) {
		const got = new Map(types.get(s.name).map((r) => [r.name, r]))
		for (const r of s.rows) {
			if (r.enum === '—') continue
			const row = got.get(r.name)
			if (r.type === 'string') assert.equal(row.type, 'string', `${s.name}.${r.name} 枚举标量应为 string`)
			assert.equal(row.comment, `枚举 ${r.enum}，取值见字典`, `${s.name}.${r.name} 枚举注释不一致`)
		}
	}
})

test('总数与词表：678 字段，无 ? 与 any', () => {
	assert.equal(dictAll.reduce((a, s) => a + s.rows.length, 0), 678)
	assert.equal(typeNames.reduce((a, n) => a + types.get(n).length, 0), 678)
	for (const [name, rows] of types) {
		for (const r of rows) {
			assert.ok(!r.type.includes('?'), `${name}.${r.name} 类型含可选标记 ?`)
			assert.ok(!/\bany\b/.test(r.type), `${name}.${r.name} 类型含 any`)
		}
	}
})
