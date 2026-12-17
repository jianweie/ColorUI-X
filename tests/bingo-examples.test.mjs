// R1-6：示例数据 / Schema / OpenAPI / Mock 与规范文档的一致性单测。
// 只做本地解析与字段核对，不联网、不启动后端。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const ROOT = path.join(import.meta.dirname, '..')
const MODULE = path.join(ROOT, 'colorui-x', 'packages', 'colorui-bingo-x')
const EXAMPLES = path.join(ROOT, 'colorui-x', 'pages', 'bingo', 'examples')
const DOC = path.join(ROOT, '..', 'docs', '01-交付与接入', 'Bingo-数据与接口规范.md')

const JSON_FILES = [
	path.join(EXAMPLES, 'data', 'prizes.json'),
	path.join(EXAMPLES, 'data', 'activity.json'),
	path.join(EXAMPLES, 'data', 'draw-response.json'),
	path.join(EXAMPLES, 'schema', 'bingo-prize.schema.json'),
	path.join(EXAMPLES, 'schema', 'bingo-activity.schema.json'),
	path.join(EXAMPLES, 'schema', 'bingo-draw.schema.json'),
	path.join(EXAMPLES, 'openapi.json'),
	path.join(MODULE, 'package.json')
]

const SLUGS = [
	'turntable', 'marquee', 'square-nine', 'scratch-card', 'gift-box', 'lotto-roll',
	'hiteggs', 'gift-rain', 'luck-shake', 'doll-machine', 'shake-dice', 'guess-gift'
]
const CODES = [0, 1001, 1002, 1003, 1004, 1005, 1006, 5000]
const PRIZE_KEYS = ['id', 'name', 'image', 'color']
const ACTIVITY_KEYS = ['id', 'title', 'type', 'startAt', 'endAt', 'dailyLimit', 'totalLimit', 'prizes', 'rules']
const REQUEST_KEYS = ['activityId', 'userId', 'idempotencyKey', 'clientTime']
const RESPONSE_KEYS = ['code', 'message', 'requestId', 'prizeId', 'prizeIndex', 'prize', 'remainingChances']

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'))
const sorted = (list) => list.slice().sort()

const prizes = readJson(JSON_FILES[0])
const activityDoc = readJson(JSON_FILES[1])
const drawDoc = readJson(JSON_FILES[2])
const prizeSchema = readJson(JSON_FILES[3])
const activitySchema = readJson(JSON_FILES[4])
const drawSchema = readJson(JSON_FILES[5])
const openapi = readJson(JSON_FILES[6])
const activity = activityDoc.activity

test('① 8 个 JSON 文件全部可解析，且不含密码 / 凭据 / 真实用户', () => {
	assert.equal(JSON_FILES.length, 8)
	const secretPatterns = [/appsecret/i, /password/i, /\bsecret\b/i, /\btoken\b/i, /eyJ[A-Za-z0-9_-]{10,}/]
	for (const file of JSON_FILES) {
		const text = fs.readFileSync(file, 'utf8')
		assert.doesNotThrow(() => JSON.parse(text), `${path.basename(file)} 应可 JSON.parse`)
		for (const re of secretPatterns) {
			assert.equal(re.test(text), false, `${path.basename(file)} 不应命中 ${re}`)
		}
	}
	const requestExample = openapi.paths['/api/bingo/draw'].post.requestBody.content['application/json'].example
	assert.match(requestExample.userId, /^u_\d+$/)
	assert.match(requestExample.idempotencyKey, /^[0-9a-f-]{36}$/)
})

test('② prizes.json 12 条、四字段齐全、id 唯一、颜色合法', () => {
	assert.equal(prizes.length, 12)
	const ids = new Set()
	for (const prize of prizes) {
		assert.deepEqual(sorted(Object.keys(prize)), sorted(PRIZE_KEYS))
		for (const key of PRIZE_KEYS) {
			assert.equal(typeof prize[key], 'string', `${prize.id}.${key} 应为 string`)
		}
		assert.ok(prize.id.length > 0 && prize.name.length > 0)
		assert.match(prize.color, /^#[0-9a-fA-F]{6}$/)
		assert.equal(ids.has(prize.id), false, `id 重复：${prize.id}`)
		ids.add(prize.id)
	}
})

test('③ activity.json 9 个必填字段齐全、type 命中 12 个 slug、奖池数值合法', () => {
	for (const key of ACTIVITY_KEYS) {
		assert.equal(Object.hasOwn(activity, key), true, `缺少字段 ${key}`)
	}
	assert.deepEqual(sorted(Object.keys(activity)), sorted(ACTIVITY_KEYS))
	assert.ok(SLUGS.includes(activity.type), `type 不在 12 个 slug 中：${activity.type}`)
	assert.match(activity.startAt, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/)
	assert.match(activity.endAt, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/)
	assert.equal(typeof activity.dailyLimit, 'number')
	assert.equal(typeof activity.totalLimit, 'number')
	assert.deepEqual(activity.prizes, prizes)
	assert.equal(activityDoc.prizePool.length, prizes.length)
	let weightSum = 0
	for (const item of activityDoc.prizePool) {
		assert.deepEqual(sorted(Object.keys(item)), ['prizeId', 'stock', 'weight'])
		assert.equal(typeof item.weight, 'number')
		assert.equal(typeof item.stock, 'number')
		assert.ok(item.weight >= 0 && item.stock >= 0)
		assert.ok(prizes.some((p) => p.id === item.prizeId), `奖池引用了不存在的奖品：${item.prizeId}`)
		weightSum += item.weight
	}
	assert.equal(weightSum, 100)
})

test('④ draw-response.json 成功 + 失败两组，成功下标在范围内，mock 与成功组同形', async () => {
	const success = drawDoc.success
	assert.deepEqual(sorted(Object.keys(success)), sorted(RESPONSE_KEYS))
	assert.equal(success.code, 0)
	assert.ok(Number.isInteger(success.prizeIndex))
	assert.ok(success.prizeIndex >= 0 && success.prizeIndex < prizes.length)
	assert.equal(success.prizeId, prizes[success.prizeIndex].id)
	assert.deepEqual(success.prize, prizes[success.prizeIndex])
	assert.ok(Number.isInteger(success.remainingChances) && success.remainingChances >= 0)

	assert.equal(drawDoc.failures.length, CODES.length - 1)
	const failCodes = []
	for (const failure of drawDoc.failures) {
		assert.deepEqual(sorted(Object.keys(failure)), sorted(RESPONSE_KEYS))
		assert.equal(failure.prize, null)
		assert.equal(failure.prizeId, '')
		assert.equal(failure.prizeIndex, -1)
		assert.ok(CODES.includes(failure.code) && failure.code != 0)
		failCodes.push(failure.code)
	}
	assert.deepEqual(sorted(failCodes), sorted(CODES.filter((c) => c != 0)))

	const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cu-bingo-examples-'))
	const src = fs.readFileSync(path.join(EXAMPLES, 'mock', 'draw.uts'), 'utf8')
	fs.writeFileSync(path.join(tmp, 'draw.mts'), src)
	const mock = await import(pathToFileURL(path.join(tmp, 'draw.mts')).href)
	const result = mock.mockDraw(activity)
	assert.deepEqual(sorted(Object.keys(result)), sorted(Object.keys(success)))
	assert.equal(result.code, 0)
	assert.equal(typeof result.message, 'string')
	assert.equal(typeof result.requestId, 'string')
	assert.ok(result.prizeIndex >= 0 && result.prizeIndex < prizes.length)
	assert.deepEqual(result.prize, prizes[result.prizeIndex])
})

test('⑤ 3 个 Schema 的 required 与示例一致，openapi 只含 POST /api/bingo/draw', () => {
	assert.deepEqual(sorted(prizeSchema.required), sorted(PRIZE_KEYS))
	assert.deepEqual(sorted(activitySchema.required), sorted(ACTIVITY_KEYS))
	assert.deepEqual(sorted(drawSchema.$defs.request.required), sorted(REQUEST_KEYS))
	assert.deepEqual(sorted(drawSchema.$defs.response.required), sorted(RESPONSE_KEYS))
	assert.deepEqual(sorted(drawSchema.$defs.response.properties.code.enum), sorted(CODES))

	for (const key of ACTIVITY_KEYS) {
		assert.equal(Object.hasOwn(activitySchema.properties, key), true, `activity schema 缺 properties.${key}`)
	}
	assert.equal(activitySchema.properties.prizes.items.$ref, '#/$defs/prize')

	const paths = Object.keys(openapi.paths)
	assert.deepEqual(paths, ['/api/bingo/draw'])
	assert.deepEqual(Object.keys(openapi.paths['/api/bingo/draw']), ['post'])
	const post = openapi.paths['/api/bingo/draw'].post
	assert.deepEqual(
		sorted(Object.keys(post.requestBody.content['application/json'].example)),
		sorted(openapi.components.schemas.BingoDrawRequest.required)
	)
	assert.deepEqual(
		sorted(Object.keys(post.responses['200'].content['application/json'].example)),
		sorted(openapi.components.schemas.BingoDrawResponse.required)
	)
	assert.deepEqual(sorted(openapi.components.schemas.BingoDrawResponse.properties.code.enum), sorted(CODES))
})

test('⑥ 规范文档错误码与示例、测试三处一致，含 5 节且不写「已实现后端」', () => {
	const doc = fs.readFileSync(DOC, 'utf8')
	assert.equal(doc.includes('已实现后端'), false)
	for (const title of ['字段表', '错误码', '时序', '前端接入片段', '后端实现清单']) {
		assert.ok(doc.includes(title), `文档缺少「${title}」一节`)
	}
	const docCodes = []
	const rowRe = /^\|\s*`(\d+)`\s*\|/gm
	let m
	while ((m = rowRe.exec(doc)) != null) {
		docCodes.push(Number(m[1]))
	}
	assert.deepEqual(sorted(docCodes), sorted(CODES))

	const failCodes = drawDoc.failures.map((f) => f.code)
	assert.deepEqual(sorted([0, ...failCodes]), sorted(CODES))

	for (const field of ['prizeIndex', 'prizeId', 'remainingChances', 'idempotencyKey', 'clientTime', 'requestId']) {
		assert.ok(doc.includes(field), `文档缺少字段 ${field}`)
	}
	assert.ok(doc.includes(':prize-index=') && doc.includes(':prize-list='))
})
