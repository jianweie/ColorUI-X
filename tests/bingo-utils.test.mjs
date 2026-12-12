// Bingo 通用工具单测：把 colorui-bingo/utils/*.uts 逐字复制成 .mts 后由 Node 执行，
// 测的是组件将来 import 的同一份源码，不写替身实现。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const UTILS = path.join(import.meta.dirname, '..', 'colorui-x', 'uni_modules', 'colorui-bingo', 'utils')
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'cu-bingo-utils-'))

function load(name) {
	const src = fs.readFileSync(path.join(UTILS, name + '.uts'), 'utf8')
	const dst = path.join(TMP, name + '.mts')
	fs.writeFileSync(dst, src)
	return import(pathToFileURL(dst).href)
}

const random = await load('random')
const ease = await load('ease')
const ticker = await load('ticker')

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

test('randomInt 落在闭区间且两端可达', () => {
	const seen = new Set()
	for (let i = 0; i < 200; i++) {
		const v = random.randomInt(0, 1)
		assert.ok(Number.isInteger(v))
		assert.ok(v >= 0 && v <= 1)
		seen.add(v)
	}
	assert.ok(seen.has(0) && seen.has(1))
	assert.ok(random.randomInt(3, 3) === 3)
})

test('randomInt 在 min > max 时自动交换', () => {
	for (let i = 0; i < 50; i++) {
		const v = random.randomInt(5, 1)
		assert.ok(Number.isInteger(v) && v >= 1 && v <= 5)
	}
})

test('randomInt 对非整数先取整', () => {
	for (let i = 0; i < 50; i++) {
		const v = random.randomInt(1.9, 3.2)
		assert.ok(Number.isInteger(v))
		assert.ok(v >= 1 && v <= 3)
	}
	for (let i = 0; i < 50; i++) {
		const v = random.randomInt(-3.2, -1.9)
		assert.ok(Number.isInteger(v))
		assert.ok(v >= -3 && v <= -1)
	}
})

test('pickWeightedIndex 空数组返回 -1', () => {
	assert.equal(random.pickWeightedIndex([]), -1)
})

test('pickWeightedIndex 权重和 ≤0 时均匀回退到合法下标', () => {
	for (let i = 0; i < 50; i++) {
		const a = random.pickWeightedIndex([0, 0, 0])
		assert.ok(a >= 0 && a <= 2)
		const b = random.pickWeightedIndex([-1, -2])
		assert.ok(b >= 0 && b <= 1)
	}
})

test('pickWeightedIndex 单权重必中、负权重按 0', () => {
	for (let i = 0; i < 50; i++) {
		assert.equal(random.pickWeightedIndex([0, 0, 5, 0]), 2)
		assert.equal(random.pickWeightedIndex([-5, 1]), 1)
	}
})

test('shuffleIndices 返回完整置换且不越界', () => {
	const arr = random.shuffleIndices(8)
	assert.equal(arr.length, 8)
	assert.deepEqual([...arr].sort((a, b) => a - b), [0, 1, 2, 3, 4, 5, 6, 7])
	assert.ok(arr.every((v) => Number.isInteger(v) && v >= 0 && v < 8))
})

test('shuffleIndices 对 count <= 0 返回空数组', () => {
	assert.deepEqual(random.shuffleIndices(0), [])
	assert.deepEqual(random.shuffleIndices(-3), [])
})

test('easeOutCubic / easeInOutCubic 端点、夹取与单调性', () => {
	assert.equal(ease.easeOutCubic(0), 0)
	assert.equal(ease.easeOutCubic(1), 1)
	assert.equal(ease.easeOutCubic(-1), 0)
	assert.equal(ease.easeOutCubic(2), 1)
	assert.equal(ease.easeInOutCubic(0), 0)
	assert.equal(ease.easeInOutCubic(1), 1)
	assert.equal(ease.easeInOutCubic(-0.5), 0)
	assert.equal(ease.easeInOutCubic(1.5), 1)
	assert.equal(ease.easeInOutCubic(0.5), 0.5)
	let prevOut = -1
	let prevInOut = -1
	for (let i = 0; i <= 10; i++) {
		const t = i / 10
		const a = ease.easeOutCubic(t)
		const b = ease.easeInOutCubic(t)
		assert.ok(a >= prevOut && b >= prevInOut)
		prevOut = a
		prevInOut = b
	}
})

test('startTicker 回调计数递增，cancel 后停止，run 可重启', async () => {
	let count = 0
	const t = ticker.startTicker(() => {
		count++
	}, 16)
	assert.equal(typeof t.run, 'function')
	assert.equal(typeof t.cancel, 'function')

	t.run()
	await sleep(90)
	const running = count
	assert.ok(running >= 3)

	t.run()
	await sleep(50)
	assert.ok(count > running)

	t.cancel()
	const stopped = count
	await sleep(90)
	assert.equal(count, stopped)

	t.run()
	await sleep(60)
	assert.ok(count > stopped)
	t.cancel()
})
