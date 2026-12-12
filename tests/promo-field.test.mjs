// 纯函数单测（R0-3）：.uts 不能被 Node 直接加载，复制成 .mts 后由 Node 类型剥离执行，
// 因此测的是组件 import 的同一份源码，不是另写的替身实现（手法照 tests/utils.test.mjs）。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const UTILS = path.join(import.meta.dirname, '..', 'colorui-x', 'uni_modules', 'colorui-promo', 'utils')
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'cu-promo-field-'))

async function load(name) {
	const src = fs.readFileSync(path.join(UTILS, `${name}.uts`), 'utf8')
	const dst = path.join(TMP, `${name}.mts`)
	fs.writeFileSync(dst, src)
	return import(pathToFileURL(dst).href)
}

const field = await load('field')

// —— promoPick

test('promoPick 一级点路径直取', () => {
	assert.equal(field.promoPick({ title: '限时秒杀' }, 'title'), '限时秒杀')
})

test('promoPick 三级点路径逐级下钻', () => {
	const item = { sku: { price: { sale: 9900 } } }
	assert.equal(field.promoPick(item, 'sku.price.sale'), 9900)
})

test('promoPick 数组下标 a.b[0].c', () => {
	const item = { a: { b: [{ c: '第一项' }, { c: '第二项' }] } }
	assert.equal(field.promoPick(item, 'a.b[0].c'), '第一项')
	assert.equal(field.promoPick(item, 'a.b[1].c'), '第二项')
})

test('promoPick 缺键返回 null', () => {
	assert.equal(field.promoPick({ a: 1 }, 'b'), null)
	assert.equal(field.promoPick({ a: { b: 1 } }, 'a.c'), null)
})

test('promoPick 空路径与非法路径返回 null', () => {
	assert.equal(field.promoPick({ a: 1 }, ''), null)
	assert.equal(field.promoPick({ a: 1 }, 'a..b'), null)
	assert.equal(field.promoPick({ a: 1 }, 'a.'), null)
	assert.equal(field.promoPick({ a: 1 }, 'a[b]'), null)
})

test('promoPick 下标越界返回 null', () => {
	const item = { list: [1, 2] }
	assert.equal(field.promoPick(item, 'list[2]'), null)
	assert.equal(field.promoPick(item, 'list[0]'), 1)
})

test('promoPick 取到 0 与 false 不当作缺失', () => {
	assert.equal(field.promoPick({ n: 0, b: false }, 'n'), 0)
	assert.equal(field.promoPick({ n: 0, b: false }, 'b'), false)
})

// —— promoField

test('promoField 覆盖命中优先于默认键', () => {
	const item = { goodsName: '商品 A' }
	const ov = { title: 'goodsName' }
	assert.equal(field.promoField(item, ov, 'title', ['name', 'goodTitle']), '商品 A')
})

test('promoField 覆盖值非字符串跳过', () => {
	const item = { name: '默认名', goodsName: '商品 B' }
	const ov = { title: 42 }
	assert.equal(field.promoField(item, ov, 'title', ['name']), '默认名')
})

test('promoField 覆盖命中空值时继续 fallback', () => {
	const item = { goodsName: null, name: '默认名' }
	const ov = { title: 'goodsName' }
	assert.equal(field.promoField(item, ov, 'title', ['name']), '默认名')
})

test('promoField 默认路径按顺序命中第一个非空', () => {
	const item = { goodTitle: '备选一', name: '备选二' }
	assert.equal(field.promoField(item, {}, 'title', ['missing', 'goodTitle', 'name']), '备选一')
})

test('promoField 全空返回 null', () => {
	assert.equal(field.promoField({}, {}, 'title', ['a', 'b.c']), null)
})

// —— promoText

test('promoText null 用兜底', () => {
	assert.equal(field.promoText(null, '--'), '--')
})

test('promoText 字符串原样（含空串）', () => {
	assert.equal(field.promoText('大促', '--'), '大促')
	assert.equal(field.promoText('', '--'), '')
})

test('promoText 数字与布尔转文本', () => {
	assert.equal(field.promoText(50, '--'), '50')
	assert.equal(field.promoText(true, '--'), 'true')
	assert.equal(field.promoText(false, '--'), 'false')
})

test('promoText 对象与数组用兜底', () => {
	assert.equal(field.promoText({ a: 1 }, '--'), '--')
	assert.equal(field.promoText([1, 2], '--'), '--')
})

// —— promoNumber

test('promoNumber 数字原样', () => {
	assert.equal(field.promoNumber(9900, -1), 9900)
	assert.equal(field.promoNumber(0, -1), 0)
})

test('promoNumber 数字串解析', () => {
	assert.equal(field.promoNumber('19.9', -1), 19.9)
})

test('promoNumber 非数字串用兜底', () => {
	assert.equal(field.promoNumber('热卖', -1), -1)
	assert.equal(field.promoNumber('', -1), -1)
})

test('promoNumber NaN 与非有限值用兜底', () => {
	assert.equal(field.promoNumber(NaN, -1), -1)
	assert.equal(field.promoNumber(Infinity, -1), -1)
	assert.equal(field.promoNumber(-Infinity, -1), -1)
})

test('promoNumber null 与非法类型用兜底', () => {
	assert.equal(field.promoNumber(null, -1), -1)
	assert.equal(field.promoNumber(true, -1), -1)
	assert.equal(field.promoNumber({}, -1), -1)
})
