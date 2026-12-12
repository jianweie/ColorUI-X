import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'

const ROOT = path.resolve(import.meta.dirname, '..')
const COMPONENTS = path.join(ROOT, 'colorui-x', 'uni_modules', 'colorui-x', 'components')
const THEME = path.join(ROOT, 'colorui-x', 'uni_modules', 'colorui-x', 'theme', 'token.scss')
const PAGES = path.join(ROOT, 'colorui-x', 'pages')
const ROUTES = path.join(ROOT, 'colorui-x', 'pages.json')

function read(file) {
	return fs.readFileSync(file, 'utf8')
}

test('第一阶段组件层 Token 已登记', () => {
	const source = read(THEME)
	const required = [
		'$cu-button-info-bg',
		'$cu-button-primary-bg',
		'$cu-button-pressed-opacity',
		'$cu-button-disabled-opacity',
		'$cu-popup-surface',
		'$cu-popup-close-offset',
		'$cu-swiper-surface',
		'$cu-swiper-indicator-active',
		'$cu-swiper-indicator-inactive',
		'$cu-swiper-indicator-line-width',
		'$cu-swiper-indicator-dot-size'
	]
	for (const token of required) {
		assert.ok(source.includes(token + ':'), `缺少 Token ${token}`)
	}
	assert.doesNotMatch(source, /\$cu-popup-overlay-opacity:/, '遮罩透明度仍由数值型公开属性控制，不应伪装成 CSS Token')
})

test('cu-button 状态契约保留并可检索', () => {
	const source = read(path.join(COMPONENTS, 'cu-button', 'cu-button.uvue'))
	assert.match(source, /cu-button--disabled/)
	assert.match(source, /cu-button--loading/)
	assert.match(source, /cu-button--hover/)
	assert.match(source, /\$cu-button-pressed-opacity/)
	assert.match(source, /\$cu-button-disabled-opacity/)
	assert.doesNotMatch(source, /opacity:\s*0\.85/)
	assert.doesNotMatch(source, /opacity:\s*0\.5/)
})

test('cu-popup 状态契约使用组件 Token', () => {
	const source = read(path.join(COMPONENTS, 'cu-popup', 'cu-popup.uvue'))
	for (const prop of ['show', 'overlay', 'closeable', 'closeOnClickOverlay', 'mode']) {
		assert.match(source, new RegExp(`${prop}:`), `缺少 cu-popup 属性 ${prop}`)
	}
	assert.match(source, /emit\('open'\)/)
	assert.match(source, /emit\('close'\)/)
	assert.match(source, /\$cu-popup-surface/)
	assert.match(source, /\$cu-popup-close-offset/)
	assert.doesNotMatch(source, /background-color:\s*\$cu-bg-surface/)
})

test('cu-swiper 颜色和指示器状态契约使用 Token', () => {
	const source = read(path.join(COMPONENTS, 'cu-swiper', 'cu-swiper.uvue'))
	assert.match(source, /indicatorActiveColor:[\s\S]*var\(--cu-swiper-indicator-active/)
	assert.match(source, /indicatorInactiveColor:[\s\S]*var\(--cu-swiper-indicator-inactive/)
	assert.match(source, /bgColor:[\s\S]*var\(--cu-swiper-surface/)
	for (const token of [
		'$cu-swiper-title-text',
		'$cu-swiper-indicator-offset',
		'$cu-swiper-indicator-line-width',
		'$cu-swiper-indicator-dot-size',
		'$cu-swiper-indicator-dot-active-width'
	]) {
		assert.ok(source.includes(token), `缺少 cu-swiper Token ${token}`)
	}
	assert.match(source, /indicatorMode:/)
	assert.match(source, /loading:\s*\{ type: Boolean/)
})

test('三个现有演示入口已经注册', () => {
	const routes = read(ROUTES)
	for (const route of ['pages/base/cu-button', 'pages/base/cu-popup', 'pages/base/cu-swiper']) {
		assert.match(routes, new RegExp(`path":\\s*"${route}"`), `未注册演示入口 ${route}`)
	}
	for (const page of ['cu-button.uvue', 'cu-popup.uvue', 'cu-swiper.uvue']) {
		assert.ok(fs.existsSync(path.join(PAGES, 'base', page)), `缺少演示页 ${page}`)
	}
})
