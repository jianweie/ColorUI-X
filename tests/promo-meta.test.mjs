// R6-2：大促元数据契约（判据与工作区 ColorUI-X-Web/ColorUI.Web/Content/PromoMeta.cs 对齐；该工程不公开，不在本仓）。
// 元数据是可再生成物（docs/04-测试与验收/实测记录/_promo_meta.mjs），本测试只校验 JSON 与磁盘/包版本的自洽。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.join(import.meta.dirname, '..')
const META_FILE = path.join(ROOT, '..', 'docs', '05-运维与发布', '大促-组件元数据.json')
const MODULE = path.join(ROOT, 'colorui-x', 'packages', 'colorui-promo-x')
const SOURCE = path.join(ROOT, 'colorui-x', 'pages', 'promo')
const COMP_DIR = path.join(SOURCE, 'components')

const doc = JSON.parse(fs.readFileSync(META_FILE, 'utf8'))
const list = doc.components
const names = list.map((c) => c.name)
const ACTIVE = new Set(['已上线', '降级', '推二期'])
const GROUPS = new Map([['商品', 11], ['会场', 7], ['券与营销', 6], ['氛围', 2]])
const PROBE = 'cu-promo-probe'

const dirs = fs.readdirSync(COMP_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory() && /^cu-promo-[a-z0-9-]+$/.test(d.name))
  .map((d) => d.name)
  .sort()

test('26 条且 version 与全量包锁步', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(MODULE, 'package.json'), 'utf8'))
  assert.equal(list.length, 26)
  assert.equal(doc.version, pkg.version)
})

test('name 唯一、cu-promo- 前缀、chineseName 非空', () => {
  assert.equal(new Set(names).size, names.length)
  for (const c of list) {
    assert.match(c.name, /^cu-promo-[a-z0-9-]+$/)
    assert.ok(c.chineseName && c.chineseName.trim().length > 0, c.name + ' 缺 chineseName')
  }
})

test('四组条数 11/7/6/2 且无未知分组', () => {
  for (const [group, count] of GROUPS) {
    assert.equal(list.filter((c) => c.group === group).length, count, '分组 ' + group)
  }
  for (const c of list) {
    assert.ok(GROUPS.has(c.group), c.name + ' 分组非法：' + c.group)
  }
})

test('status 只取三值，推二期件不建目录', () => {
  for (const c of list) {
    assert.ok(ACTIVE.has(c.status), c.name + ' status 非法：' + c.status)
  }
  const deferred = list.filter((c) => c.status === '推二期').map((c) => c.name)
  assert.deepEqual(deferred, ['cu-promo-idol-beans'])
  assert.equal(dirs.includes('cu-promo-idol-beans'), false)
})

test('demoRoute 以 /pages/promo/ 开头且 name 指向本件', () => {
  for (const c of list) {
    assert.match(c.demoRoute, /^\/pages\/promo\//)
    assert.ok(c.demoRoute.includes('name=' + c.name), c.name + ' demoRoute 未指向本件：' + c.demoRoute)
  }
})

test('全量包 README 的档位数与一句话逐件等于 JSON（台账 209 防再漂移）', () => {
  const md = fs.readFileSync(path.join(MODULE, 'README.md'), 'utf8')
  const rows = [...md.matchAll(/^\| `([a-z0-9-]+)` \| [^|]+ \| (\d+) \| ([^|]+) \|$/gm)]
  assert.equal(rows.length, list.filter((c) => c.status !== '推二期').length, 'README 表内行数与非推二期件数不等')
  const byName = new Map(list.map((c) => [c.name, c]))
  for (const r of rows) {
    const c = byName.get(r[1])
    assert.ok(c, 'README 列了 JSON 没有的件：' + r[1])
    assert.equal(+r[2], c.variants, c.name + ' README 档位数与 JSON 不等')
    assert.equal(r[3].trim(), c.intro, c.name + ' README 一句话与 JSON 不等')
  }
})

test('intro/notes/snippet 非空、slots 含 default', () => {
  for (const c of list) {
    assert.ok(c.intro && c.intro.trim().length > 0, c.name + ' intro 为空')
    assert.ok(Array.isArray(c.notes) && c.notes.length > 0, c.name + ' notes 为空')
    assert.ok(c.notes.every((n) => n && n.trim().length > 0), c.name + ' notes 含空行')
    assert.ok(c.snippet && c.snippet.trim().length > 0, c.name + ' snippet 为空')
    assert.ok(Array.isArray(c.slots) && c.slots.some((s) => s.name === 'default'), c.name + ' slots 缺 default')
  }
})

test('JSON 与组件目录集合相等（D6=B：推二期件无目录，探针不入 JSON）', () => {
  const active = names.filter((n) => n !== 'cu-promo-idol-beans').sort()
  const onDisk = dirs.filter((n) => n !== PROBE)
  assert.deepEqual(active, onDisk)
  assert.equal(dirs.includes(PROBE), true)
  assert.equal(names.includes(PROBE), false)
})

// 以下三条把 `docs/04-测试与验收/实测记录/_promo_meta.mjs` 的生成期校验搬到测试期：源码改了 prop / event / slot
// 而忘了重生成元数据时，不必等下一次跑生成器就会红。正则与生成器逐字同法（含 COMMON 豁免表）。
const COMMON = ['items', 'fieldMapping', 'customStyle', 'customClass', 'url', 'linkType']

function propsBlockOf(src) {
  const start = src.indexOf('defineProps({')
  if (start < 0) { return '' }
  let depth = 0
  for (let p = start + 'defineProps('.length; p < src.length; p++) {
    if (src[p] === '{') { depth++ }
    else if (src[p] === '}') { depth--; if (depth === 0) { return src.slice(start, p + 1) } }
  }
  return ''
}

test('25 件的 props / events / slots 与源码双向一致', () => {
  for (const c of list.filter((x) => x.status !== '推二期')) {
    const src = fs.readFileSync(path.join(COMP_DIR, c.name, c.name + '.uvue'), 'utf8')
    const block = propsBlockOf(src)
    assert.ok(block.length > 0, c.name + ' 源码缺 defineProps')
    for (const p of c.props) {
      assert.ok(new RegExp('\\b' + p.name + ':\\s*\\{').test(block), c.name + ' prop 未在源码声明: ' + p.name)
    }
    const srcNames = [...block.matchAll(/^\t\t([A-Za-z0-9_]+): \{ type: [A-Za-z]+, default: .+? \},?$/gm)]
      .map((m) => m[1]).filter((n) => !COMMON.includes(n))
    for (const n of srcNames) {
      assert.ok(c.props.some((p) => p.name === n), c.name + ' 源码有而元数据缺 prop: ' + n)
    }
    for (const ev of c.events) {
      assert.ok(src.includes("emit('" + ev.name + "'"), c.name + ' event 未在源码 emit: ' + ev.name)
    }
    const em = src.match(/defineEmits\(\[([^\]]*)\]\)/)
    const srcEmits = em ? em[1].split(',').map((s) => s.trim().replace(/['"]/g, '')).filter(Boolean) : []
    for (const n of srcEmits) {
      assert.ok(c.events.some((ev) => ev.name === n), c.name + ' 源码有而元数据缺 event: ' + n)
    }
    for (const s of c.slots) {
      if (s.name === 'default') { continue }
      assert.ok(src.includes('<slot name="' + s.name + '"'), c.name + ' slot 未在源码声明: ' + s.name)
    }
    const srcSlots = []
    for (const sm of src.matchAll(/<slot(?:\s+name="([^"]+)")?/g)) {
      const n = sm[1] ?? 'default'
      if (!srcSlots.includes(n)) { srcSlots.push(n) }
    }
    for (const n of srcSlots) {
      assert.ok(c.slots.some((s) => s.name === n), c.name + ' 源码有而元数据缺 slot: ' + n)
    }
  }
})

test('examples/snippets 的件集合与内容逐字等于 JSON 的 snippet', () => {
  const dir = path.join(SOURCE, 'examples', 'snippets')
  const online = list.filter((c) => c.status !== '推二期')
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.uvue.txt')).sort()
  assert.deepEqual(files, [...online.map((c) => c.name), PROBE].map((n) => n + '.uvue.txt').sort())
  for (const c of online) {
    const txt = fs.readFileSync(path.join(dir, c.name + '.uvue.txt'), 'utf8').trim()
    assert.equal(txt, c.snippet.trim(), c.name + ' 的 snippets 文件与 JSON 不一致')
  }
})

test('PROPS.md 的节与 JSON 同序，每节 Props 行名称与 JSON 同序', () => {
  const lines = fs.readFileSync(path.join(MODULE, 'PROPS.md'), 'utf8').split(/\r?\n/)
  const secs = []
  let cur = null
  for (const l of lines) {
    const h = l.match(/^## `(cu-promo-[a-z0-9-]+)`$/)
    if (h) { cur = { name: h[1], body: [] }; secs.push(cur); continue }
    if (cur) { cur.body.push(l) }
  }
  assert.equal(secs.length, list.length, 'PROPS.md 节数与 JSON 件数不等')
  secs.forEach((s, i) => {
    assert.equal(s.name, list[i].name, '第 ' + (i + 1) + ' 节与 JSON 顺序不一致')
    const b = s.body.join('\n')
    const pi = b.indexOf('### Props')
    const ei = b.indexOf('### Events')
    const block = b.slice(pi < 0 ? 0 : pi, ei > pi ? ei : b.length)
    const rows = [...block.matchAll(/^\| `([^`]+)` \|/gm)].map((r) => r[1])
    assert.deepEqual(rows, list[i].props.map((p) => p.name), s.name + ' 的 PROPS.md Props 行与 JSON 不一致')
  })
})
