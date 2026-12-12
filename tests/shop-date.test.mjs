// shop-date.uts 单测（R0-3）：相对时间阈值 / 倒计时 / 时段区间（4 个 test 块）。
// .uts 复制成 .mts 执行；date.uts 一并复制，其余逐字保留（同 tests/utils.test.mjs 的加载法）。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const ROOT = path.join(import.meta.dirname, '..')
const SHOP_UTILS = path.join(ROOT, 'colorui-x', 'uni_modules', 'colorui-shop', 'utils')
const X_UTILS = path.join(ROOT, 'colorui-x', 'uni_modules', 'colorui-x', 'utils')
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'cu-shop-date-'))

for (const dep of ['date']) {
	const src = fs.readFileSync(path.join(X_UTILS, dep + '.uts'), 'utf8')
	fs.writeFileSync(path.join(TMP, dep + '.mts'), src)
}
const shopDateSrc = fs.readFileSync(path.join(SHOP_UTILS, 'shop-date.uts'), 'utf8')
	.replace(/from '\.\.\/\.\.\/colorui-x\/utils\/([\w-]+)\.uts'/g, "from './$1.mts'")
fs.writeFileSync(path.join(TMP, 'shop-date.mts'), shopDateSrc)
const shopDate = await import(pathToFileURL(path.join(TMP, 'shop-date.mts')).href)

const NOW = 1750000000000

test('relativeTime 五个阈值边界与未来时间', () => {
	assert.deepEqual(shopDate.relativeTime(NOW - 59999, NOW), { key: 'shop.time.justNow', value: 0 })
	assert.deepEqual(shopDate.relativeTime(NOW + 5000, NOW), { key: 'shop.time.justNow', value: 0 })
	assert.deepEqual(shopDate.relativeTime(NOW - 60000, NOW), { key: 'shop.time.minuteAgo', value: 1 })
	assert.deepEqual(shopDate.relativeTime(NOW - 3599999, NOW), { key: 'shop.time.minuteAgo', value: 59 })
	assert.deepEqual(shopDate.relativeTime(NOW - 3600000, NOW), { key: 'shop.time.hourAgo', value: 1 })
	assert.deepEqual(shopDate.relativeTime(NOW - 86399999, NOW), { key: 'shop.time.hourAgo', value: 23 })
	assert.deepEqual(shopDate.relativeTime(NOW - 86400000, NOW), { key: 'shop.time.dayAgo', value: 1 })
	assert.deepEqual(shopDate.relativeTime(NOW - 2591999999, NOW), { key: 'shop.time.dayAgo', value: 29 })
})

test('relativeTime 超过 30 天回绝对时间毫秒值', () => {
	const ms = NOW - 2592000000
	assert.deepEqual(shopDate.relativeTime(ms, NOW), { key: 'shop.time.absoluteDate', value: ms })
})

test('formatCountdown 非正数归零、补两位、满 100 小时原样', () => {
	assert.equal(shopDate.formatCountdown(0), '00:00:00')
	assert.equal(shopDate.formatCountdown(-1500), '00:00:00')
	assert.equal(shopDate.formatCountdown(3661000), '01:01:01')
	assert.equal(shopDate.formatCountdown(90061000), '25:01:01')
	assert.equal(shopDate.formatCountdown(360000000), '100:00:00')
})

test('formatTimeRange 跨午时段', () => {
	const start = new Date(2026, 9, 31, 11, 30, 0).getTime()
	const end = new Date(2026, 9, 31, 13, 5, 0).getTime()
	assert.equal(shopDate.formatTimeRange(start, end), '11:30-13:05')
})
