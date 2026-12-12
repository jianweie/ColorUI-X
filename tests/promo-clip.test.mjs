// 纯函数单测（R1-1）：.uts 不能被 Node 直接加载，复制成 .mts 后由 Node 类型剥离执行，
// 因此测的是组件 import 的同一份源码，不是另写的替身实现（手法照 tests/promo-field.test.mjs）。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const UTILS = path.join(import.meta.dirname, '..', 'colorui-x', 'uni_modules', 'colorui-promo', 'utils')
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'cu-promo-clip-'))

async function load(name) {
	const src = fs.readFileSync(path.join(UTILS, `${name}.uts`), 'utf8')
	const dst = path.join(TMP, `${name}.mts`)
	fs.writeFileSync(dst, src)
	return import(pathToFileURL(dst).href)
}

const clip = await load('clip')

test('promoClip 未超长原样返回（含等长边界）', () => {
	assert.equal(clip.promoClip('限时秒杀', 4), '限时秒杀')
	assert.equal(clip.promoClip('限时秒杀', 8), '限时秒杀')
	assert.equal(clip.promoClip('', 3), '')
})

test('promoClip maxChars <= 0 原样返回', () => {
	assert.equal(clip.promoClip('限时秒杀大促', 0), '限时秒杀大促')
	assert.equal(clip.promoClip('限时秒杀大促', -3), '限时秒杀大促')
})

test('promoClip 超长时截到 maxChars-1 并补省略号，长度恰为 maxChars', () => {
	const out = clip.promoClip('限时秒杀大促', 4)
	assert.equal(out, '限时秒…')
	assert.equal(out.length, 4)
	const out2 = clip.promoClip('abcdef', 3)
	assert.equal(out2, 'ab…')
	assert.equal(out2.length, 3)
})

test('promoClip maxChars == 1 只返回省略号', () => {
	assert.equal(clip.promoClip('限时秒杀', 1), '…')
	assert.equal(clip.promoClip('a', 1), 'a')
	assert.equal(clip.promoClip('', 1), '')
})

test('promoClip 中英混排按字符计数', () => {
	assert.equal(clip.promoClip('Promo 大促 2026', 9), 'Promo 大促…')
	assert.equal(clip.promoClip('Promo 大促 2026', 9).length, 9)
})

test('promoClip 恰好超一位时只保留 maxChars-1 个字符', () => {
	assert.equal(clip.promoClip('ABCDE', 5), 'ABCDE')
	assert.equal(clip.promoClip('ABCDEF', 5), 'ABCD…')
	assert.equal(clip.promoClip('ABCDEF', 6), 'ABCDEF')
})

test('promoClip maxChars == 2 保留首字符', () => {
	assert.equal(clip.promoClip('限时秒杀', 2), '限…')
	assert.equal(clip.promoClip('ab', 2), 'ab')
})

test('promoPad2 一位数补零、两位数原样、小数先取整', () => {
	assert.equal(clip.promoPad2(0), '00')
	assert.equal(clip.promoPad2(5), '05')
	assert.equal(clip.promoPad2(9), '09')
	assert.equal(clip.promoPad2(10), '10')
	assert.equal(clip.promoPad2(60), '60')
	assert.equal(clip.promoPad2(1.9), '01')
})
