// R6-2：单件包契约（方案 §3.4 四条硬规则 + 必需文件）。
// 先重生成单件包（不入库），再跑官方 single-check，最后逐包复核检查脚本未覆盖的项。
// 2026-11-01：生成与校验全部落到系统临时目录（CUX_DIST_DIR），跑完即删，不再碰仓根共享 dist/。
//   旧写法在 npm test 时跑 promo-dist.mjs，而它当时删整个 dist 根，把并行轨的 cu-shop-* / cu-bingo-* 产物一并抹掉（台账 223/257）。
import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

const ROOT = path.join(import.meta.dirname, '..')
const MODULE = path.join(ROOT, 'colorui-x', 'packages', 'colorui-promo-x')
const SCRIPTS = path.join(MODULE, 'scripts')
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'cux-promo-single-'))
const DIST = path.join(TMP, 'uni_modules')
const SRC_VERSION = JSON.parse(fs.readFileSync(path.join(MODULE, 'package.json'), 'utf8')).version

after(() => { fs.rmSync(TMP, { recursive: true, force: true }) })

const run = (script) => spawnSync(process.execPath, [path.join(SCRIPTS, script)], {
  cwd: ROOT,
  encoding: 'utf8',
  env: { ...process.env, CUX_DIST_DIR: DIST }
})
const dist = run('promo-dist.mjs')
const single = run('promo-single-check.mjs')

const pkgNames = fs.existsSync(DIST)
  ? fs.readdirSync(DIST, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^cu-promo-[a-z0-9-]+$/.test(d.name))
    .map((d) => d.name)
    .sort()
  : []
const PROBE = 'cu-promo-probe'

const blocks = (src, tag) => {
  const out = []
  const re = new RegExp('<' + tag + '[^>]*>([\\s\\S]*?)</' + tag + '>', 'g')
  let m
  while ((m = re.exec(src)) != null) { out.push(m[1]) }
  return out.join('\n')
}
const specifiers = (code) => {
  const out = []
  const re = /(?:from\s*|@import\s*)['"]([^'"]+)['"]/g
  let m
  while ((m = re.exec(code)) != null) { out.push(m[1]) }
  return out
}
const walk = (dir, base = dir) => {
  const out = []
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name)
    if (ent.isDirectory()) { out.push(...walk(p, base)); continue }
    out.push(path.relative(base, p).replaceAll('\\', '/'))
  }
  return out
}

test('promo:dist 与 promo:single 全绿（D6=B 口径 25 包）', () => {
  assert.equal(dist.status, 0, 'promo:dist 失败：' + (dist.stdout || '') + (dist.stderr || ''))
  assert.equal(single.status, 0, 'promo:single 失败：' + (single.stdout || '') + (single.stderr || ''))
  assert.match(single.stdout, /SINGLE OK packages=25 violations=0/)
  assert.equal(pkgNames.length, 25)
  assert.equal(pkgNames.includes(PROBE), false)
})

test('每包必需文件齐全', () => {
  const required = ['package.json', 'types.uts', 'README.md', 'PROPS.md', 'LIMITS.md', 'changelog.md', 'LICENSE']
  for (const name of pkgNames) {
    for (const rel of required) {
      assert.equal(fs.existsSync(path.join(DIST, name, rel)), true, name + ' 缺 ' + rel)
    }
    assert.equal(fs.existsSync(path.join(DIST, name, 'components', name, name + '.uvue')), true, name + ' 缺组件文件')
    assert.equal(fs.existsSync(path.join(DIST, name, 'examples', 'snippets', name + '.uvue.txt')), true, name + ' 缺示例片段')
  }
})

test('package.json 身份与版本锁步', () => {
  for (const name of pkgNames) {
    const pkg = JSON.parse(fs.readFileSync(path.join(DIST, name, 'package.json'), 'utf8'))
    assert.equal(pkg.id, name)
    assert.equal(pkg.name, name)
    assert.equal(pkg.version, SRC_VERSION)
    assert.ok(Array.isArray(pkg.uni_modules?.dependencies) && pkg.uni_modules.dependencies.includes('colorui-x'))
  }
})

test('README 首行含「二选一」', () => {
  for (const name of pkgNames) {
    const first = fs.readFileSync(path.join(DIST, name, 'README.md'), 'utf8').split(/\r?\n/)[0]
    assert.match(first, /二选一/, name + ' README 首行缺「二选一」')
  }
})

test('组件模板/import 不引用兄弟件', () => {
  for (const name of pkgNames) {
    const src = fs.readFileSync(path.join(DIST, name, 'components', name, name + '.uvue'), 'utf8')
    const template = blocks(src, 'template').replace(/<!--[\s\S]*?-->/g, '')
    const tagRe = /<\/?(cu-promo-[a-z0-9-]+)/g
    let m
    while ((m = tagRe.exec(template)) != null) {
      assert.equal(m[1], name, name + ' 模板引用兄弟件 <' + m[1] + '>')
    }
    for (const spec of specifiers(blocks(src, 'script')).concat(specifiers(blocks(src, 'style')))) {
      if (spec.includes('cu-promo-')) {
        assert.ok(spec.includes('/components/' + name + '/'), name + ' import 引用兄弟件：' + spec)
      }
    }
  }
})

test('全包不含指向全量包或演示工程的绝对路径', () => {
  for (const name of pkgNames) {
    for (const rel of walk(path.join(DIST, name))) {
      if (!/\.(md|json|uts|uvue|txt|scss)$/.test(rel)) { continue }
      const text = fs.readFileSync(path.join(DIST, name, rel), 'utf8')
      assert.equal(text.includes('@/uni_modules/colorui-promo'), false, name + ' 的 ' + rel + ' 含全量包路径')
      assert.equal(text.includes('@/pages/promo/'), false, name + ' 的 ' + rel + ' 含演示工程路径')
    }
  }
})
