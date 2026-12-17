// i18n 两包对账（R0-2）：key 集合 / 条数 / 空值 / 前缀 / 组件内字面量 key 可查。
// 词条真源是 locale/zh-Hans.uts 与 locale/en.uts，不在测试里复制第二份词表。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.join(import.meta.dirname, '..')
const SHOP = path.join(ROOT, 'colorui-x', 'common', 'shop')
const COMPONENTS = ['shop', 'shop-order'].map((name) => path.join(ROOT, 'colorui-x', 'pages', name, 'components'))
const ZH = path.join(SHOP, 'locale', 'zh-Hans.uts')
const EN = path.join(SHOP, 'locale', 'en.uts')

function parsePack(file) {
	const text = fs.readFileSync(file, 'utf8')
	const rows = []
	const re = /'([^']+)':\s*'([^']*)'/g
	let m
	while ((m = re.exec(text))) {
		rows.push({ key: m[1], value: m[2] })
	}
	return rows
}

function toMap(rows, label) {
	const map = new Map()
	for (const row of rows) {
		assert.ok(!map.has(row.key), label + ' 重复 key：' + row.key)
		map.set(row.key, row.value)
	}
	return map
}

const zhRows = parsePack(ZH)
const enRows = parsePack(EN)
const zh = toMap(zhRows, 'zh-Hans')
const en = toMap(enRows, 'en')

test('两包 key 集合相同且各 815 条', () => {
	assert.equal(zh.size, 815, 'zh-Hans 条数不是 815')
	assert.equal(en.size, 815, 'en 条数不是 815')
	assert.deepEqual([...zh.keys()].sort(), [...en.keys()].sort(), '两包 key 集合不一致')
})

test('无空值', () => {
	for (const [key, value] of zh) assert.notEqual(value.trim(), '', 'zh-Hans 空值：' + key)
	for (const [key, value] of en) assert.notEqual(value.trim(), '', 'en 空值：' + key)
})

test('全部以 shop. 开头', () => {
	for (const key of zh.keys()) assert.ok(key.startsWith('shop.'), 'zh-Hans key 前缀不是 shop.：' + key)
	for (const key of en.keys()) assert.ok(key.startsWith('shop.'), 'en key 前缀不是 shop.：' + key)
})

function listUvue(dir) {
	const out = []
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name)
		if (entry.isDirectory()) out.push(...listUvue(full))
		else if (entry.name.endsWith('.uvue')) out.push(full)
	}
	return out
}

test('组件内 cuShopT / cuShopTf 字面量 key 都能在包内找到', () => {
	const missing = []
	for (const file of COMPONENTS.flatMap(listUvue)) {
		const text = fs.readFileSync(file, 'utf8')
		const re = /cuShopT[f]?\(\s*'(shop\.[^']+)'/g
		let m
		while ((m = re.exec(text))) {
			const key = m[1]
			if (key.endsWith('.')) {
				// 动态拼接前缀（如 'shop.resultPage.' + status + 'Title'）：要求包内存在同前缀的 key
				if (![...zh.keys()].some((k) => k.startsWith(key))) missing.push(path.relative(ROOT, file) + ' → ' + key + '*')
				continue
			}
			if (!zh.has(key)) missing.push(path.relative(ROOT, file) + ' → ' + key)
		}
	}
	assert.deepEqual(missing, [], '组件内用了包内不存在的 key：' + missing.join('；'))
})
