import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'

const projectRoot = path.resolve(import.meta.dirname, '..')
const componentRoot = path.join(projectRoot, 'colorui-x', 'uni_modules', 'colorui-x', 'components')
const tokenFile = path.join(componentRoot, '..', 'theme', 'token.scss')

function componentFiles() {
  return fs.readdirSync(componentRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(componentRoot, entry.name, `${entry.name}.uvue`))
    .filter((file) => fs.existsSync(file))
}

function sourceWithoutComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '')
}

function readComponent(name) {
  return fs.readFileSync(path.join(componentRoot, name, `${name}.uvue`), 'utf8')
}

test('全组件目录保持 Token 样式入口', () => {
  const files = componentFiles()
  assert.equal(files.length, 91)
  const missing = files
    .filter((file) => path.basename(path.dirname(file)) != 'cu-icon')
    .filter((file) => !fs.readFileSync(file, 'utf8').includes("@import '../../theme/token.scss';"))
    .map((file) => path.relative(projectRoot, file))
  assert.deepEqual(missing, [])
})

test('公共颜色和透明度不再以直接默认字面量散落', () => {
  const violations = []
  for (const file of componentFiles()) {
    const source = sourceWithoutComments(fs.readFileSync(file, 'utf8'))
    if (/default:\s*'#[0-9A-Fa-f]{3,8}'/.test(source)) {
      violations.push(`${path.basename(path.dirname(file))}: direct color default`)
    }
    if (/color="#[0-9A-Fa-f]{3,8}"/.test(source)) {
      violations.push(`${path.basename(path.dirname(file))}: direct template color`)
    }
    if (/opacity:\s*0\.[0-9]+/.test(source)) {
      violations.push(`${path.basename(path.dirname(file))}: direct opacity`)
    }
  }
  assert.deepEqual(violations, [])
})

test('公共语义 Token 覆盖文字、表面、边框、主色和透明度', () => {
  const source = fs.readFileSync(tokenFile, 'utf8')
  const required = [
    '$cu-component-text-primary',
    '$cu-component-text-secondary',
    '$cu-component-text-placeholder',
    '$cu-component-surface-muted',
    '$cu-component-border-base',
    '$cu-component-primary-blue',
    '$cu-component-opacity-disabled',
    '$cu-component-opacity-muted',
    '$cu-component-opacity-loading'
  ]
  for (const token of required) {
    assert.match(source, new RegExp(`\\${token}`))
  }
})

test('主要交互组件具备可检查的状态契约', () => {
  const contracts = {
    'cu-button': ['disabled', 'loading', 'cu-button--loading', 'cu-button--hover'],
    'cu-input': ['disabled', 'focus', 'blur', 'clear'],
    'cu-popup': ['show', 'overlay', 'closeOnClickOverlay', 'closeable'],
    'cu-swiper': ['loading', 'indicator', 'change'],
    'cu-switch': ['loading', 'disabled', 'change'],
    'cu-tabs': ['disabled', 'change', 'longPress'],
    'cu-number-box': ['disabled', 'change'],
    'cu-upload': ['disabled', 'onChooseTap', 'onDelete']
  }
  for (const [name, markers] of Object.entries(contracts)) {
    const source = readComponent(name)
    for (const marker of markers) {
      assert.match(source, new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `${name} missing ${marker}`)
    }
  }
})

test('四项功能缺口已接入可验证契约', () => {
  const form = readComponent('cu-form')
  const formItem = readComponent('cu-form-item')
  const popup = readComponent('cu-popup')
  const input = readComponent('cu-input')
  const theme = fs.readFileSync(path.join(componentRoot, '..', 'theme', 'theme.css'), 'utf8')

  for (const marker of ['registerField', 'validateField', 'defineExpose({ validate', 'cu-form-error-version']) {
    assert.match(form, new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `cu-form missing ${marker}`)
  }
  for (const marker of ['cu-form-register', 'cu-form-error', 'errorMessage', 'onMounted', 'onUnmounted']) {
    assert.match(formItem, new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `cu-form-item missing ${marker}`)
  }
  for (const marker of ['overlayZIndex', 'safeAreaInsetBottom', 'safeAreaInsetTop', 'motionStyle', 'duration']) {
    assert.match(popup, new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `cu-popup missing ${marker}`)
  }
  for (const marker of ['placeholder-class', 'placeholder-style', 'confirm-type', 'confirm-hold', 'hold-keyboard', 'selection-start', 'selection-end', 'adjust-position']) {
    assert.match(input, new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `cu-input missing ${marker}`)
  }
  for (const marker of ['--cu-component-text-strong', '--cu-component-primary-brand', '--cu-component-disabled-surface']) {
    assert.match(theme, new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `theme.css missing ${marker}`)
  }
})
