// 纯函数单测（R1-1）：.uts 不能被 Node 直接加载，复制成 .mts 后由 Node 类型剥离执行，
// 因此测的是组件 import 的同一份源码，不是另写的替身实现（手法照 tests/promo-field.test.mjs）。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const UTILS = path.join(import.meta.dirname, '..', 'colorui-x', 'uni_modules', 'colorui-promo', 'utils')
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'cu-promo-price-'))

async function load(name) {
	const src = fs.readFileSync(path.join(UTILS, `${name}.uts`), 'utf8')
	const dst = path.join(TMP, `${name}.mts`)
	fs.writeFileSync(dst, src)
	return import(pathToFileURL(dst).href)
}

const price = await load('price')

test('promoMoney 自动档：整数 0 位、非整数 2 位', () => {
	assert.equal(price.promoMoney(19, -1, false), '19')
	assert.equal(price.promoMoney(19.9, -1, false), '19.90')
	assert.equal(price.promoMoney(0, -1, false), '0')
	assert.equal(price.promoMoney(0.5, -1, false), '0.50')
})

test('promoMoney 固定档 0 / 1 / 2 位', () => {
	assert.equal(price.promoMoney(1234.6, 0, false), '1235')
	assert.equal(price.promoMoney(9.96, 1, false), '10.0')
	assert.equal(price.promoMoney(9.96, 2, false), '9.96')
	assert.equal(price.promoMoney(5, 1, false), '5.0')
	assert.equal(price.promoMoney(5, 2, false), '5.00')
})

test('promoMoney 非法位数按自动档处理', () => {
	assert.equal(price.promoMoney(19.9, 3, false), '19.90')
	assert.equal(price.promoMoney(19, 3, false), '19')
	assert.equal(price.promoMoney(19.9, -2, false), '19.90')
	assert.equal(price.promoMoney(19, -2, false), '19')
})

test('promoMoney 千分位每 3 位插逗号', () => {
	assert.equal(price.promoMoney(1234567, -1, true), '1,234,567')
	assert.equal(price.promoMoney(999, -1, true), '999')
	assert.equal(price.promoMoney(1000, -1, true), '1,000')
	assert.equal(price.promoMoney(1234567.891, -1, true), '1,234,567.89')
	assert.equal(price.promoMoney(1234567.891, -1, false), '1234567.89')
})

test('promoMoney 负数保留符号并参与分组', () => {
	assert.equal(price.promoMoney(-1234.5, -1, true), '-1,234.50')
	assert.equal(price.promoMoney(-5, -1, false), '-5')
	assert.equal(price.promoMoney(-0.5, 2, true), '-0.50')
})

test('promoMoney NaN 与非有限值按 0 处理', () => {
	assert.equal(price.promoMoney(NaN, -1, true), '0')
	assert.equal(price.promoMoney(Infinity, -1, true), '0')
	assert.equal(price.promoMoney(-Infinity, 2, true), '0.00')
	assert.equal(price.promoMoney(NaN, 1, false), '0.0')
})

test('promoMoney 极大数科学计数法原样返回', () => {
	assert.equal(price.promoMoney(1e21, 2, true), '1e+21')
})

test('promoPriceParts 有小数时切 int / dec', () => {
	const p1 = price.promoPriceParts(19.9, -1, false)
	assert.equal(p1.int, '19')
	assert.equal(p1.dec, '90')
	assert.equal(p1.hasDec, true)
	const p2 = price.promoPriceParts(5, 2, false)
	assert.equal(p2.int, '5')
	assert.equal(p2.dec, '00')
	assert.equal(p2.hasDec, true)
})

test('promoPriceParts 无小数时 dec 为空且 hasDec=false', () => {
	const p1 = price.promoPriceParts(19, -1, false)
	assert.equal(p1.int, '19')
	assert.equal(p1.dec, '')
	assert.equal(p1.hasDec, false)
	const p2 = price.promoPriceParts(1234567, -1, true)
	assert.equal(p2.int, '1,234,567')
	assert.equal(p2.dec, '')
	assert.equal(p2.hasDec, false)
})

test('promoPriceParts 负数与 0 的分段', () => {
	const p1 = price.promoPriceParts(-1234.5, -1, true)
	assert.equal(p1.int, '-1,234')
	assert.equal(p1.dec, '50')
	assert.equal(p1.hasDec, true)
	const p2 = price.promoPriceParts(0, -1, false)
	assert.equal(p2.int, '0')
	assert.equal(p2.dec, '')
	assert.equal(p2.hasDec, false)
})
