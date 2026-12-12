// 纯函数单测（R3-3）：.uts 不能被 Node 直接加载，复制成 .mts 后由 Node 类型剥离执行，
// 因此测的是组件 import 的同一份源码，不是另写的替身实现（手法照 tests/promo-field.test.mjs）。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const UTILS = path.join(import.meta.dirname, '..', 'colorui-x', 'uni_modules', 'colorui-promo', 'utils')
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'cu-promo-scroll-'))

async function load(name) {
	const src = fs.readFileSync(path.join(UTILS, `${name}.uts`), 'utf8')
	const dst = path.join(TMP, `${name}.mts`)
	fs.writeFileSync(dst, src)
	return import(pathToFileURL(dst).href)
}

const scroll = await load('scroll')

test('promoScrollTarget 常规偏移：当前滚动量 + 目标视口 top - 吸顶偏移', () => {
	assert.equal(scroll.promoScrollTarget(500, 300, 80), 720)
})

test('promoScrollTarget 结果为负归 0', () => {
	assert.equal(scroll.promoScrollTarget(0, -100, 0), 0)
	assert.equal(scroll.promoScrollTarget(50, -100, 20), 0)
})

test('promoScrollTarget stickyTop 为负按 0 处理', () => {
	assert.equal(scroll.promoScrollTarget(100, 50, -30), 150)
})

test('promoNearestIndex extent 非正返回 0', () => {
	assert.equal(scroll.promoNearestIndex(500, 0, 10), 0)
	assert.equal(scroll.promoNearestIndex(500, -100, 10), 0)
})

test('promoNearestIndex 四舍五入取最近项', () => {
	assert.equal(scroll.promoNearestIndex(149, 100, 10), 1)
	assert.equal(scroll.promoNearestIndex(150, 100, 10), 2)
})

test('promoNearestIndex 上下界 clamp', () => {
	assert.equal(scroll.promoNearestIndex(-50, 100, 3), 0)
	assert.equal(scroll.promoNearestIndex(9999, 100, 3), 3)
})
