// price.uts 单测（R0-3）：分转元 / 千分位 / 符号 / 求和 / 最大余数分配（4 个 test 块）。
// .uts 复制成 .mts 执行，测的是组件 import 的同一份源码（同 tests/utils.test.mjs 的加载法）。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const ROOT = path.join(import.meta.dirname, '..')
const SHOP_UTILS = path.join(ROOT, 'colorui-x', 'uni_modules', 'colorui-shop', 'utils')
const X_UTILS = path.join(ROOT, 'colorui-x', 'uni_modules', 'colorui-x', 'utils')
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'cu-shop-price-'))

for (const dep of ['number']) {
	const src = fs.readFileSync(path.join(X_UTILS, dep + '.uts'), 'utf8')
	fs.writeFileSync(path.join(TMP, dep + '.mts'), src)
}
const priceSrc = fs.readFileSync(path.join(SHOP_UTILS, 'price.uts'), 'utf8')
	.replace(/from '\.\.\/\.\.\/colorui-x\/utils\/([\w-]+)\.uts'/g, "from './$1.mts'")
fs.writeFileSync(path.join(TMP, 'price.mts'), priceSrc)
const price = await import(pathToFileURL(path.join(TMP, 'price.mts')).href)

test('fenToYuan 只除 100，不四舍五入', () => {
	assert.equal(price.fenToYuan(0), 0)
	assert.equal(price.fenToYuan(100), 1)
	assert.equal(price.fenToYuan(1999), 19.99)
})

test('formatFen 两位小数、千分位与货币符号', () => {
	assert.equal(price.formatFen(12345678), '123,456.78')
	assert.equal(price.formatFen(0), '0.00')
	assert.equal(price.formatFen(12345678, false), '123456.78')
	assert.equal(price.formatFen(12345678, true, '¥'), '¥123,456.78')
	assert.equal(price.formatFen(-1, true, '¥'), '-¥0.01')
	assert.equal(price.formatFen(100, false, '$'), '$1.00')
})

test('sumFen 空数组为 0，可含负数', () => {
	assert.equal(price.sumFen([]), 0)
	assert.equal(price.sumFen([100, 250, -50]), 300)
})

test('allocateFen 整除 / 余数 / 空权重 / 全零权重', () => {
	assert.deepEqual(price.allocateFen(100, [1, 1, 1, 1]), [25, 25, 25, 25])
	assert.deepEqual(price.allocateFen(100, [1, 1, 1]), [34, 33, 33])
	assert.deepEqual(price.allocateFen(1, [1, 1, 1]), [1, 0, 0])
	assert.deepEqual(price.allocateFen(10, [1, 1, 1, 1]), [3, 3, 2, 2])
	assert.deepEqual(price.allocateFen(100, []), [])
	assert.deepEqual(price.allocateFen(100, [0, 0, 0]), [0, 0, 0])
})
