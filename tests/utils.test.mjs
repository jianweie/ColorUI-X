// 纯函数单测（复检 P2-10）：.uts 不能被 Node 直接加载，逐字节复制成 .mts 后按 TS 类型剥离执行，
// 因此测的是组件 import 的同一份源码，不是另写的替身实现。
// 说明：JS 的 Number.toString 不会产出「50.0」，故 numText 的尾零分支在 Node 下不可复现，
// 该分支的判据仍是编译轮 + 真机读数（见 docs/03-规则与台账/待处理问题.md 43 的 P3-1 行）。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const UTILS = path.join(import.meta.dirname, '..', 'colorui-x', 'uni_modules', 'colorui-x', 'utils')
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'cu-utils-'))

// Node 没有 UTS 运行时的 UTSJSONObject / uni / JSON.parseObject，这里给最小替身；
// 被测代码仍是 utils/*.uts 原文，只有类型注解由 Node 剥离。
const store = new Map()
const jumpcalls = []
globalThis.UTSJSONObject = { keys: (o) => Object.keys(o) }
globalThis.uni = {
	navigateTo: (o) => jumpcalls.push(['navigateTo', o]),
	redirectTo: (o) => jumpcalls.push(['redirectTo', o]),
	switchTab: (o) => jumpcalls.push(['switchTab', o]),
	reLaunch: (o) => jumpcalls.push(['reLaunch', o]),
	setStorageSync: (k, v) => store.set(k, v),
	getStorageSync: (k) => (store.has(k) ? store.get(k) : ''),
	removeStorageSync: (k) => store.delete(k)
}
JSON.parseObject = (s) => JSON.parse(s)

async function load(name, deps = []) {
	for (const dep of deps) {
		fs.copyFileSync(path.join(UTILS, `${dep}.uts`), path.join(TMP, `${dep}.mts`))
	}
	// route.uts 以相对路径 import logger.uts；把 .uts 后缀改成 .mts，其余逐字保留。
	const src = fs.readFileSync(path.join(UTILS, `${name}.uts`), 'utf8')
		.replace(/from '\.\/([\w-]+)\.uts'/g, "from './$1.mts'")
	const dst = path.join(TMP, `${name}.mts`)
	fs.writeFileSync(dst, src)
	return import(pathToFileURL(dst).href)
}

const num = await load('number')
const touch = await load('touch')
const logger = await load('logger')
const date = await load('date')
const fn = await load('function')
const route = await load('route', ['logger'])
const storage = await load('storage')
const env = await load('env')

test('padZero 左补零到目标长度，超长原样返回', () => {
	assert.equal(num.padZero(5, 2), '05')
	assert.equal(num.padZero(0, 3), '000')
	assert.equal(num.padZero(12, 2), '12')
	assert.equal(num.padZero(123, 2), '123')
})

test('numText 整数原样、小数保留有效位', () => {
	assert.equal(num.numText(50), '50')
	assert.equal(num.numText(-3), '-3')
	assert.equal(num.numText(0.5), '0.5')
	assert.equal(num.numText(1.5), '1.5')
	assert.equal(num.numText(100.01), '100.01')
})

test('fingerX / fingerY 取 touches，缺失回退 changedTouches，都无则 -1', () => {
	assert.equal(touch.fingerX({ touches: [{ clientX: 10, clientY: 20 }], changedTouches: [] }), 10)
	assert.equal(touch.fingerY({ touches: [{ clientX: 10, clientY: 20 }], changedTouches: [] }), 20)
	assert.equal(touch.fingerX({ touches: [], changedTouches: [{ clientX: 7, clientY: 8 }] }), 7)
	assert.equal(touch.fingerY({ touches: [], changedTouches: [{ clientX: 7, clientY: 8 }] }), 8)
	assert.equal(touch.fingerX({ touches: [], changedTouches: [] }), -1)
	assert.equal(touch.fingerY({ touches: [], changedTouches: [] }), -1)
})

test('cuWarn 同消息只打一次；cuDebug 受 debug 开关；总开关关闭后都不打', () => {
	const calls = []
	const origWarn = console.warn
	const origLog = console.log
	console.warn = (m) => calls.push(String(m))
	console.log = (m) => calls.push('LOG:' + String(m))
	try {
		logger.setDebug(false)
		logger.cuWarn('单测-去重消息')
		logger.cuWarn('单测-去重消息')
		assert.equal(calls.length, 1)
		logger.cuDebug('单测-debug')
		assert.equal(calls.length, 1)
		logger.setDebug(true)
		logger.cuDebug('单测-debug')
		assert.equal(calls.length, 2)
		logger.setLogEnabled(false)
		logger.cuWarn('单测-关闭后新消息')
		logger.cuDebug('单测-关闭后新 debug')
		assert.equal(calls.length, 2)
		logger.setLogEnabled(true)
	} finally {
		console.warn = origWarn
		console.log = origLog
	}
})

test('formatDate 默认/中文/短格式与未识别字符原样输出', () => {
	const ms = new Date(2026, 9, 28, 9, 5, 7).getTime()
	assert.equal(date.formatDate(ms), '2026-10-28 09:05:07')
	assert.equal(date.formatDate(ms, 'YYYY年MM月DD日'), '2026年10月28日')
	assert.equal(date.formatDate(ms, 'YY/M/D H:m:s'), '26/10/28 9:5:7')
	assert.equal(date.formatDate(ms, 'YYYY!MM|DD'), '2026!10|28')
})

test('formatDate 非正数按 1970 起点，形状仍符合 pattern', () => {
	const s = date.formatDate(0)
	assert.match(s, /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
	assert.equal(date.formatDate(-5), s)
})

test('formatMoney 千分位 / 小数位 / 负号 / 科学计数法原样返回', () => {
	assert.equal(num.formatMoney(1234567.891), '1,234,567.89')
	assert.equal(num.formatMoney(-1234.5), '-1,234.50')
	assert.equal(num.formatMoney(0), '0.00')
	assert.equal(num.formatMoney(1234.5, 2, false), '1234.50')
	assert.equal(num.formatMoney(1234.6, 0), '1,235')
	assert.equal(num.formatMoney(1e21), '1e+21')
})

test('throttle 首次立即执行、窗口内丢弃、cancel 后立即执行', () => {
	const realNow = Date.now
	let clock = 1000
	Date.now = () => clock
	try {
		let n = 0
		const t = fn.throttle(() => {
			n = n + 1
		}, 100)
		t.run()
		assert.equal(n, 1)
		clock = 1050
		t.run()
		assert.equal(n, 1)
		clock = 1100
		t.run()
		assert.equal(n, 2)
		t.cancel()
		clock = 1101
		t.run()
		assert.equal(n, 3)
	} finally {
		Date.now = realNow
	}
})

test('debounce 末次 run 后只执行一次，cancel 取消等待中的执行', async () => {
	let n = 0
	const d = fn.debounce(() => {
		n = n + 1
	}, 30)
	d.run()
	d.run()
	d.run()
	await new Promise((resolve) => setTimeout(resolve, 90))
	assert.equal(n, 1)
	d.run()
	d.cancel()
	await new Promise((resolve) => setTimeout(resolve, 60))
	assert.equal(n, 1)
})

test('buildUrl 单层编码、空参数不带问号、null 值编码为空串', () => {
	assert.equal(
		route.buildUrl('/pages/probe/utils', { a: '中文 &=值', n: 2 }),
		'/pages/probe/utils?a=' + encodeURIComponent('中文 &=值') + '&n=2'
	)
	assert.equal(route.buildUrl('/p', {}), '/p')
	assert.equal(route.buildUrl('/p', { a: null }), '/p?a=')
})

test('getQuery 缺失 / 空串 / null 一律回落 fallback', () => {
	assert.equal(route.getQuery({ x: '7' }, 'x'), '7')
	assert.equal(route.getQuery({ empty: '' }, 'empty', '默认'), '默认')
	assert.equal(route.getQuery({}, 'missing', '默认'), '默认')
	assert.equal(route.getQuery({ x: null }, 'x', 'f'), 'f')
})

test('openPage 空 url 与未知 type 不跳；四分支各调对应 uni 方法', () => {
	jumpcalls.length = 0
	route.openPage('')
	route.openPage('/pages/x', 'unknown')
	assert.equal(jumpcalls.length, 0)
	route.openPage('/pages/a')
	route.openPage('/pages/b', 'redirectTo')
	route.openPage('/pages/c', 'switchTab')
	route.openPage('/pages/d', 'reLaunch')
	assert.deepEqual(
		jumpcalls.map((c) => c[0]),
		['navigateTo', 'redirectTo', 'switchTab', 'reLaunch']
	)
	assert.deepEqual(
		jumpcalls.map((c) => c[1].url),
		['/pages/a', '/pages/b', '/pages/c', '/pages/d']
	)
})

test('openPage 失败回调打 [colorui-x] 告警', () => {
	const calls = []
	const origWarn = console.warn
	console.warn = (m) => calls.push(String(m))
	try {
		jumpcalls.length = 0
		route.openPage('/pages/fail-openpage')
		jumpcalls[0][1].fail()
		assert.equal(calls.length, 1)
		assert.equal(calls[0], '[colorui-x] navigateTo 失败: /pages/fail-openpage')
	} finally {
		console.warn = origWarn
	}
})

test('storage 字符串档：读写、空串与缺失回落、删除后回落', () => {
	store.clear()
	storage.setStorageString('k', 'v')
	assert.equal(storage.getStorageString('k'), 'v')
	storage.setStorageString('k', '')
	assert.equal(storage.getStorageString('k', '默认'), '默认')
	assert.equal(storage.getStorageString('missing', '默认'), '默认')
	storage.removeStorage('k')
	assert.equal(storage.getStorageString('k', '已删除'), '已删除')
})

test('storage 对象档：JSON 往返、缺失与非法串返回 null', () => {
	store.clear()
	storage.setStorageObject('o', { name: 'Tom', age: 30 })
	const o = storage.getStorageObject('o')
	assert.equal(o.name, 'Tom')
	assert.equal(o.age, 30)
	assert.equal(storage.getStorageObject('missing'), null)
	storage.setStorageString('bad', '{bad')
	assert.equal(storage.getStorageObject('bad'), null)
})

// Node 没有条件编译预处理：env.uts 里 #ifdef 三支都是注释，三条赋值会依次执行（末次为 web），
// 因此平台值的真判据只能是 U1 探针 G7 与演示页真机读数；这里只守导出面。
test('env 导出齐备，平台名落在四档之内', () => {
	assert.ok(['android', 'ios', 'web', 'unknown'].includes(env.platformName()))
	assert.equal(typeof env.isAndroid(), 'boolean')
	assert.equal(typeof env.isIOS(), 'boolean')
	assert.equal(typeof env.isWeb(), 'boolean')
})
