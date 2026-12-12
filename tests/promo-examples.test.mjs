// R0-9：8 份示例 JSON、8 份 mock、dirty.uts 与 field-map.md 的机械校验。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const EXAMPLES = path.join(import.meta.dirname, '..', 'colorui-x', 'uni_modules', 'colorui-promo', 'examples')
const DATA = path.join(EXAMPLES, 'data')
const MOCK = path.join(EXAMPLES, 'mock')
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'cu-promo-examples-'))

const GOODS_KEYS = ['id', 'image', 'name', 'desc', 'price', 'linePrice', 'tag', 'sold', 'url']

const SCHEMA = {
  'goods.json': { id: 'string', image: 'string', name: 'string', desc: 'string', price: 'number', linePrice: 'number', tag: 'string', sold: 'number', url: 'string' },
  'coupons.json': { id: 'string', kind: 'string', value: 'number', threshold: 'number', scope: 'string', validTime: 'string', status: 'string', skin: 'string', platformAmount: 'number', memberAmount: 'number', claimed: 'boolean', needCount: 'number', joinedCount: 'number', avatars: 'string[]', buttonText: 'string' },
  'hall.json': { id: 'string', title: 'string', subtitle: 'string', image: 'string', items: 'object[]' },
  'rank.json': { id: 'string', rank: 'number', image: 'string', name: 'string', desc: 'string', price: 'number', linePrice: 'number', tag: 'string' },
  'shop.json': { id: 'string', logo: 'string', name: 'string', distance: 'string', followers: 'number', tag: 'string', url: 'string' },
  'live.json': { id: 'string', cover: 'string', liveStatus: 'string', viewers: 'number', anchor: 'string', title: 'string', goods: 'object[]', src: 'string', duration: 'number', author: 'string', authorAvatar: 'string', pageView: 'number', productImage: 'string', productName: 'string', productPrice: 'number' },
  'tasks.json': { id: 'string', name: 'string', desc: 'string', times: 'number', maxTimes: 'number', status: 'string', actionText: 'string' },
  'brands.json': { id: 'string', logo: 'string', name: 'string', subtitle: 'string' }
}

const MOCKS = {
  'goods.json': 'goodsDemo',
  'coupons.json': 'couponsDemo',
  'hall.json': 'hallDemo',
  'rank.json': 'rankDemo',
  'shop.json': 'shopDemo',
  'live.json': 'liveDemo',
  'tasks.json': 'tasksDemo',
  'brands.json': 'brandsDemo'
}

const PLACEHOLDER = 'https://dummyimage.com/'

function readJson(name) {
  return JSON.parse(fs.readFileSync(path.join(DATA, name), 'utf8'))
}

function readMock(name) {
  return fs.readFileSync(path.join(MOCK, name.replace('.json', '.uts')), 'utf8')
}

function typeOk(value, type) {
  if (type === 'string[]') { return Array.isArray(value) && value.every((v) => typeof v === 'string') }
  if (type === 'object[]') { return Array.isArray(value) && value.every((v) => v != null && typeof v === 'object' && !Array.isArray(v)) }
  if (type === 'object') { return value != null && typeof value === 'object' && !Array.isArray(value) }
  return typeof value === type
}

test('data 下恰好 8 份 JSON，无 video.json，每组 3 条', () => {
  const files = fs.readdirSync(DATA).filter((f) => f.endsWith('.json')).sort()
  assert.deepEqual(files, Object.keys(SCHEMA).sort())
  assert.equal(files.includes('video.json'), false)
  for (const name of files) {
    const arr = readJson(name)
    assert.ok(Array.isArray(arr), name + ' 顶层不是数组')
    assert.equal(arr.length, 3, name + ' 条数不是 3')
  }
})

test('每份 JSON 的键集合与约束表逐字一致', () => {
  for (const [name, schema] of Object.entries(SCHEMA)) {
    const expected = Object.keys(schema).sort()
    for (const record of readJson(name)) {
      assert.deepEqual(Object.keys(record).sort(), expected, name + ' 键集合不符')
    }
  }
})

test('每条字段类型符合约束表', () => {
  for (const [name, schema] of Object.entries(SCHEMA)) {
    readJson(name).forEach((record, i) => {
      for (const [key, type] of Object.entries(schema)) {
        assert.ok(typeOk(record[key], type), `${name}[${i}].${key} 不是 ${type}`)
      }
    })
  }
})

test('枚举值与数值约束合法', () => {
  const coupons = readJson('coupons.json')
  for (const c of coupons) {
    assert.ok(['coupon', 'subsidy', 'share'].includes(c.kind), 'kind 非法：' + c.kind)
    assert.ok(['available', 'used', 'expired'].includes(c.status), 'status 非法：' + c.status)
    assert.ok(['red', 'gold', 'gray'].includes(c.skin), 'skin 非法：' + c.skin)
  }
  for (const l of readJson('live.json')) {
    assert.ok(['living', 'preview', 'replay'].includes(l.liveStatus), 'liveStatus 非法：' + l.liveStatus)
  }
  for (const t of readJson('tasks.json')) {
    assert.ok(['todo', 'doing', 'done'].includes(t.status), 'status 非法：' + t.status)
  }
  assert.deepEqual(readJson('rank.json').map((r) => r.rank), [1, 2, 3])
})

test('占位图 URL 统一以 https://dummyimage.com/ 开头', () => {
  const imageKeys = {
    'goods.json': ['image'],
    'coupons.json': ['avatars'],
    'hall.json': ['image'],
    'rank.json': ['image'],
    'shop.json': ['logo'],
    'live.json': ['cover', 'authorAvatar', 'productImage'],
    'tasks.json': [],
    'brands.json': ['logo']
  }
  for (const [name, keys] of Object.entries(imageKeys)) {
    for (const record of readJson(name)) {
      for (const key of keys) {
        const values = Array.isArray(record[key]) ? record[key] : [record[key]]
        for (const v of values) {
          assert.ok(typeof v === 'string' && v.startsWith(PLACEHOLDER), `${name}.${key} 不是占位图 URL：${v}`)
        }
      }
    }
  }
  for (const c of readJson('coupons.json')) {
    assert.equal(c.avatars.length, 3, 'avatars 不是 3 个')
  }
})

test('hall / live 的商品子对象都是完整 9 键', () => {
  const expected = GOODS_KEYS.slice().sort()
  for (const h of readJson('hall.json')) {
    assert.equal(h.items.length, 2, 'hall items 不是 2 条')
    for (const g of h.items) {
      assert.deepEqual(Object.keys(g).sort(), expected, 'hall items 键集合不符')
    }
  }
  for (const l of readJson('live.json')) {
    assert.equal(l.goods.length, 2, 'live goods 不是 2 条')
    for (const g of l.goods) {
      assert.deepEqual(Object.keys(g).sort(), expected, 'live goods 键集合不符')
    }
  }
})

test('live.json 每条 15 键（直播 7 + 视频 8）', () => {
  for (const l of readJson('live.json')) {
    assert.equal(Object.keys(l).length, 15)
  }
})

test('8 份 mock 各只有 1 个 export const 且与 JSON 深比较', async () => {
  for (const [name, exportName] of Object.entries(MOCKS)) {
    const src = readMock(name)
    const exports = [...src.matchAll(/export\s+const\s+([A-Za-z0-9_]+)/g)].map((m) => m[1])
    assert.deepEqual(exports, [exportName], name + ' 导出不唯一')
    const dst = path.join(TMP, name.replace('.json', '.mts'))
    fs.writeFileSync(dst, src)
    const mod = await import(pathToFileURL(dst).href)
    assert.deepEqual(mod[exportName], readJson(name), name + ' mock 与 JSON 不一致')
  }
})

test('dirty.uts 只有 5 个导出且内容符合 §12.2 第 6 条', () => {
  const src = fs.readFileSync(path.join(EXAMPLES, 'dirty.uts'), 'utf8')
  const names = [...src.matchAll(/export\s+const\s+([A-Za-z0-9_]+)/g)].map((m) => m[1])
  assert.deepEqual(names, ['dirtyItemsEmpty', 'dirtyItemsMissing', 'dirtyItemsType', 'dirtyObjectEmpty', 'dirtyScalarEmpty'])
  assert.match(src, /dirtyItemsEmpty: UTSJSONObject\[\] = \[\]/)
  assert.match(src, /dirtyItemsMissing: UTSJSONObject\[\] = \[\{\}\]/)
  assert.match(src, /dirtyItemsType: UTSJSONObject\[\] = \[\{ price: '12\.5', name: 123, image: 456 \}\]/)
  assert.match(src, /dirtyObjectEmpty: UTSJSONObject = \{\}/)
  assert.match(src, /dirtyScalarEmpty: string = ''/)
})

test('field-map.md 只有 6 列且覆盖 52 个语义键', () => {
  const md = fs.readFileSync(path.join(EXAMPLES, 'field-map.md'), 'utf8')
  const tableLines = md.split(/\r?\n/).filter((l) => l.trim().startsWith('|'))
  assert.ok(tableLines.length >= 3, '没有表格')
  for (const line of tableLines) {
    const cells = line.split('|').slice(1, -1).map((c) => c.trim())
    assert.equal(cells.length, 6, '列数不是 6：' + line)
  }
  const keys = tableLines
    .map((line) => line.split('|').slice(1, -1).map((c) => c.trim()))
    .filter((cells) => cells[0] !== '语义键' && !/^-+$/.test(cells[0]))
    .map((cells) => cells[0].replace(/`/g, ''))
  assert.equal(new Set(keys).size, keys.length, '语义键有重复')

  const group1 = ['id', 'kind', 'image', 'name', 'desc', 'price', 'linePrice', 'tag', 'sold', 'url', 'value', 'threshold', 'scope', 'validTime', 'status', 'skin', 'platformAmount', 'memberAmount', 'claimed', 'needCount', 'joinedCount', 'avatars', 'buttonText', 'title', 'subtitle', 'items', 'rank', 'medalColor', 'logo', 'distance', 'followers', 'cover', 'liveStatus', 'viewers', 'anchor', 'goods', 'src', 'duration', 'author', 'authorAvatar', 'pageView', 'productImage', 'productName', 'productPrice', 'product', 'tasks', 'times', 'maxTimes', 'actionText', 'brands']
  const group2 = ['icon', 'activeIcon']
  const appendixA = ['id', 'image', 'name', 'desc', 'price', 'linePrice', 'tag', 'sold', 'url', 'rank', 'logo', 'distance', 'followers', 'cover', 'liveStatus', 'viewers', 'anchor', 'goods', 'src', 'duration', 'author', 'authorAvatar', 'pageView', 'title', 'productImage', 'productName', 'productPrice', 'subtitle', 'items', 'icon', 'activeIcon', 'status', 'times', 'maxTimes', 'actionText']
  const set = new Set(keys)
  for (const k of [...group1, ...group2, ...appendixA]) {
    assert.ok(set.has(k), 'field-map 缺语义键：' + k)
  }
  assert.equal(appendixA.length, 35)
  assert.equal(group1.length + group2.length, 52)
  assert.equal(md.includes('视情况'), false, '出现「视情况」')
  for (const line of tableLines.slice(2)) {
    const cells = line.split('|').slice(1, -1).map((c) => c.trim())
    assert.ok(cells[3] !== '', '类型列为空：' + cells[0])
    assert.ok(cells[4] !== '', '缺省行为列为空：' + cells[0])
  }
})

test('field-map.md 的 8 个视频专属键只写 cu-promo-video', () => {
  const md = fs.readFileSync(path.join(EXAMPLES, 'field-map.md'), 'utf8')
  const videoOnly = ['src', 'duration', 'author', 'authorAvatar', 'pageView', 'productImage', 'productName', 'productPrice']
  const rows = new Map()
  for (const line of md.split(/\r?\n/).filter((l) => l.trim().startsWith('|'))) {
    const cells = line.split('|').slice(1, -1).map((c) => c.trim())
    if (cells[0] === '语义键' || /^-+$/.test(cells[0])) { continue }
    rows.set(cells[0].replace(/`/g, ''), cells[5].replace(/`/g, '').trim())
  }
  for (const key of videoOnly) {
    assert.equal(rows.get(key), 'cu-promo-video', key + ' 的使用组件列不是 cu-promo-video')
  }
})

test('示例数据与 dirty.uts 不含手机号、token、真实店铺 ID', () => {
  const texts = []
  for (const name of Object.keys(SCHEMA)) {
    texts.push(fs.readFileSync(path.join(DATA, name), 'utf8'))
    texts.push(readMock(name))
  }
  texts.push(fs.readFileSync(path.join(EXAMPLES, 'dirty.uts'), 'utf8'))
  for (const text of texts) {
    assert.equal(/\b1[3-9]\d{9}\b/.test(text), false, '出现手机号')
    assert.equal(/(token|secret|appsecret|password|shopId)/i.test(text), false, '出现敏感键或凭据')
  }
})
