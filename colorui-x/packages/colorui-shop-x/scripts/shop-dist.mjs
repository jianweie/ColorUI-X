// Shop 单件包生成（R0-8）：镜像式打包到仓库根 dist/uni_modules/（方案 §2.9）。
//   node colorui-x/uni_modules/colorui-shop-x/scripts/shop-dist.mjs [--expect <n>]
//   node .../shop-dist.mjs --fixture        # 追加生成 dist/fixture（P0-13）
//   node .../shop-dist.mjs --p014           # 追加生成 dist/fixture 双包版（P0-14）
// 产物可再生、不入库（根 .gitignore 的 /dist/）；只清理自己的 cu-shop-* 目标目录，不动 dist/ 下其它模块的产物。
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { inspectShopSnippetImages, SHOP_IMAGE_BASE } from './shop-snippet-images.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const SRC = path.resolve(HERE, '..')
const ROOT = path.resolve(SRC, '../../..')
// CUX_DIST_DIR 可覆盖输出目录（与 promo-dist 同一变量）：测试/按库发行时可落到临时目录或独立目录，避免写共享 dist/。
// 产物与文档已移出本仓库：产物在 ColorUI 根 _artifacts/dist，文档在 ColorUI 根 docs/
const OUT = process.env.CUX_DIST_DIR
	? path.resolve(process.env.CUX_DIST_DIR)
	: path.join(ROOT, '..', '_artifacts', 'dist', 'uni_modules')
const FIXTURE = path.join(ROOT, '..', '_artifacts', 'dist', 'fixture')
const BASE_X = path.join(ROOT, 'colorui-x', 'uni_modules', 'colorui-x')
const LICENSE_FALLBACK = path.join(BASE_X, 'LICENSE')
const SINGLE_CHECK = path.join(HERE, 'shop-single-check.mjs')
const REG_DIR = path.join(ROOT, '..', 'docs', '03-规则与台账', '电商组件登记册.d')
// Shop 示例图片通过用户配置的 HTTPS CDN 提供；单件包只带对应片段，不内置图片文件。
const COMMON = path.join(ROOT, 'colorui-x', 'common', 'shop')
const SHOP_PAGES = path.join(ROOT, 'colorui-x', 'pages', 'shop')
const SHOP_ORDER_PAGES = path.join(ROOT, 'colorui-x', 'pages', 'shop-order')
const COMPONENT_ROOTS = [path.join(SHOP_PAGES, 'components'), path.join(SHOP_ORDER_PAGES, 'components')]

const argv = process.argv.slice(2)
const flagOf = (name) => argv.includes(name)
const valueOf = (name) => {
	const i = argv.indexOf(name)
	return i >= 0 && i + 1 < argv.length ? argv[i + 1] : ''
}

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'))
const ensure = (p) => fs.mkdirSync(p, { recursive: true })
const copyIf = (src, dst) => {
	if (!fs.existsSync(src)) { return false }
	ensure(path.dirname(dst))
	fs.copyFileSync(src, dst)
	return true
}
const copyDirIf = (src, dst) => {
	if (!fs.existsSync(src)) { return false }
	fs.cpSync(src, dst, { recursive: true })
	return true
}
const walkFiles = (dir) => {
	const out = []
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name)
		if (ent.isDirectory()) { out.push(...walkFiles(p)) } else { out.push(p) }
	}
	return out
}

const srcPkg = readJson(path.join(SRC, 'package.json'))
const version = srcPkg.version
if (typeof version != 'string' || version.length == 0) {
	console.error('[x] colorui-shop-x/package.json 缺少 version')
	process.exit(1)
}

const componentDirs = new Map()
for (const root of COMPONENT_ROOTS) {
	if (!fs.existsSync(root)) { continue }
	for (const ent of fs.readdirSync(root, { withFileTypes: true })) {
		if (ent.isDirectory() && /^cu-shop-[a-z0-9-]+$/.test(ent.name)) {
			if (componentDirs.has(ent.name)) {
				console.error('[x] 组件重复来源：' + ent.name)
				process.exit(1)
			}
			componentDirs.set(ent.name, path.join(root, ent.name))
		}
	}
}
const names = [...componentDirs.keys()].sort()
if (names.length == 0) {
	console.error('[x] pages/shop 与 pages/shop-order 的 components/ 下没有 cu-shop-* 组件')
	process.exit(1)
}

const readEntities = (name) => {
	const p = path.join(componentDirs.get(name), 'entities.txt')
	if (!fs.existsSync(p)) {
		console.log('[!] ' + name + ' 缺少 entities.txt，按 0 实体处理')
		return []
	}
	return [...new Set(fs.readFileSync(p, 'utf8').split(/\r?\n/).map((s) => s.trim()).filter((s) => s.length > 0))]
}

const sliceSection = (text, name) => {
	const marker = '## ' + name
	const start = text.indexOf(marker)
	if (start < 0) { return null }
	const next = text.indexOf('\n## ', start + marker.length)
	return (next < 0 ? text.slice(start) : text.slice(start, next)).trim() + '\n'
}

// 单件包里的 LIMITS.md 只装本件那一节：登记册一级标题是中文件名，而 LIMITS.md 的分节标记是「# <中文件名> 限制」，
// 与 PROPS.md 的「## cu-shop-<slug>」不同形，故按登记册标题另取一次；取不到仍回全文（宁大不小，不删文档）。
const titleOf = (slug) => {
	const file = path.join(REG_DIR, slug + '.md')
	if (!fs.existsSync(file)) { return '' }
	const m = fs.readFileSync(file, 'utf8').replace(/^﻿/, '').split(/\r?\n/)[0].match(/^#\s+(.+)$/)
	return m === null ? '' : m[1].trim()
}

const sliceLimits = (text, title) => {
	if (title === '') { return null }
	const marker = '# ' + title + ' 限制'
	const start = text.indexOf(marker)
	if (start < 0) { return null }
	const next = text.indexOf('\n---\n', start + marker.length)
	return (next < 0 ? text.slice(start) : text.slice(start, next)).trim() + '\n'
}

// 4 件单件包（台账 263）：样例数据取自宿主实体的哪一段，按组件 props 反查后写进 README。
// 字段路径以 examples/data/*.json 的真实结构为准（不是台账初稿里拟的路径）。
const SAMPLE_SOURCE = {
	'cu-shop-detail-action-bar': '本件无实体 prop（状态由宿主传 `cartCount` / `favorited` 等）；`examples/data/order.json` 仅作演示页的订单上下文参考，不直接喂给组件。',
	'cu-shop-goods-params': 'props `groups` 为参数组数组，`examples/data/goods.json` 里没有 `paramGroups` 字段；参数组结构见演示页 `pages/shop/goods-params`。',
	'cu-shop-qa-panel': 'props `questions` ← `examples/data/qa.json` 的 `questions` 数组。',
	'cu-shop-review-form': 'props `orderItem` ← `examples/data/order.json` 的 `items[]`（取单个订单商品）；`examples/data/review.json` 是本件提交产物的参照实体。'
}

const sampleSourceOf = (name) => {
	const note = SAMPLE_SOURCE[name]
	if (note === undefined) { return '' }
	return '\n## 样例数据来源\n\n' + note + '\n'
}

const readmeHead = (name) => `全量包与单件包二选一，不要同时安装

# ${name} 单件包

版本 \`${version}\`，由 \`shop-dist.mjs\` 从 ColorUI-X 当前 Shop 组件源码生成，请勿手改。共享依赖与基础件路径会转换为单件包可用路径。

只装 1–2 件 Shop 组件时用本包；装 3 件以上请改用全量包 \`colorui-shop-x\`。同一组件不要同时安装两者，否则 easycom 会扫到同名标签。

## 安装

1. 先安装完整 \`colorui-x\`（本包只声明依赖，不复制基础组件）。
2. 把 \`${name}\` 文件夹放进宿主项目的 \`uni_modules/\` 下，easycom 自动扫描后即可使用。

## 内容

- \`components/${name}/${name}.uvue\`：当前组件源码（共享依赖与基础件路径按单件安装位置转换）。
- \`types.uts\` / \`utils/\` / \`theme/\` / \`locale/\` / \`store/\`：共享代码副本。
- \`examples/data/\` + \`examples/schema/\` + \`examples/FIELDS.md\`：本件消费实体的样例数据、schema 与字段字典（只读参考，不含生成器或 mock 服务）。
- \`examples/snippets/\`：本件的复制即用页面片段（样例数据已内联，不依赖全量库的 mock）。
- 示例片段图片由 ${SHOP_IMAGE_BASE} 提供，显示时需要联网；小程序宿主还须将域名加入合法下载域名。生产环境可替换为自有图片地址；本包不内置图片文件。
- \`PROPS.md\` / \`LIMITS.md\` / \`changelog.md\` / \`LICENSE\`：本件文档。
${sampleSourceOf(name)}`

// 只清理自己的目标目录；dist/uni_modules 下其它模块（如并行会话的 cu-promo-*）不动。
ensure(OUT)
for (const ent of fs.readdirSync(OUT, { withFileTypes: true })) {
	if (ent.isDirectory() && /^cu-shop-/.test(ent.name)) {
		fs.rmSync(path.join(OUT, ent.name), { recursive: true, force: true })
	}
}

let totalEntities = 0

for (const name of names) {
	const pkgDir = path.join(OUT, name)
	ensure(pkgDir)

	const compSrc = componentDirs.get(name)
	const compFile = path.join(compSrc, name + '.uvue')
	if (!fs.existsSync(compFile)) {
		console.error('[x] ' + name + ' 缺少组件入口 ' + name + '.uvue')
		process.exit(1)
	}
	fs.cpSync(compSrc, path.join(pkgDir, 'components', name), { recursive: true })
	const pkgCompDir = path.join(pkgDir, 'components', name)
	fs.rmSync(path.join(pkgCompDir, 'entities.txt'), { force: true })
	for (const absFile of walkFiles(pkgCompDir)) {
		const rel = path.relative(pkgCompDir, absFile)
		if (!/\.(uvue|uts|scss)$/.test(rel)) { continue }
		const text = fs.readFileSync(absFile, 'utf8')
		const rewritten = text
			.replace(/@\/common\/shop\/(locale|store|utils)\//g, '../../$1/')
			.replace(/(?:\.\.\/)+common\/shop\/theme\//g, '../../theme/')
			.replace(/@\/uni_modules\/colorui-x\//g, '../../../colorui-x/')
		if (rewritten !== text) { fs.writeFileSync(absFile, rewritten, 'utf8') }
	}

	copyIf(path.join(SHOP_PAGES, 'types.uts'), path.join(pkgDir, 'types.uts'))
	copyDirIf(path.join(COMMON, 'utils'), path.join(pkgDir, 'utils'))
	copyDirIf(path.join(COMMON, 'theme'), path.join(pkgDir, 'theme'))
	copyDirIf(path.join(COMMON, 'locale'), path.join(pkgDir, 'locale'))
	copyDirIf(path.join(COMMON, 'store'), path.join(pkgDir, 'store'))

	const entities = readEntities(name)
	for (const entity of entities) {
		if (!copyIf(path.join(COMMON, 'examples', 'data', entity + '.json'), path.join(pkgDir, 'examples', 'data', entity + '.json'))) {
			console.log('[!] ' + name + ' 缺少 examples/data/' + entity + '.json')
		}
		if (!copyIf(path.join(COMMON, 'examples', 'schema', entity + '.schema.json'), path.join(pkgDir, 'examples', 'schema', entity + '.schema.json'))) {
			console.log('[!] ' + name + ' 缺少 examples/schema/' + entity + '.schema.json')
		}
	}
	totalEntities += entities.length

	copyIf(path.join(SRC, 'FIELDS.md'), path.join(pkgDir, 'examples', 'FIELDS.md'))

	const slug = name.startsWith('cu-shop-') ? name.slice('cu-shop-'.length) : name
	// 台账 286：片段已改成自包含（样例值内联为片段内字面量，不再 import 全量库 examples/mock），
	// 单件安装可直接复制，故随包带本件那一份；只拷同 slug 的一份，不整目录复制。
	const snippets = copyIf(path.join(COMMON, 'examples', 'snippets', slug + '.uvue.txt'), path.join(pkgDir, 'examples', 'snippets', slug + '.uvue.txt')) ? 1 : 0
	if (snippets === 0) { console.log('[!] ' + name + ' 缺少 examples/snippets/' + slug + '.uvue.txt') }

	// CDN 图片仅按本地契约提取清单；不下载或复制图片字节进包。
	const snippetText = snippets === 1
		? fs.readFileSync(path.join(pkgDir, 'examples', 'snippets', slug + '.uvue.txt'), 'utf8') : ''
	const { cdnNames, localNames, rejectedUrls } = inspectShopSnippetImages(snippetText)
	if (rejectedUrls.length > 0) {
		console.error('[x] ' + name + ' 片段含未获准的地址：' + rejectedUrls.join(', '))
		process.exit(1)
	}
	if (localNames.length > 0) {
		console.error('[x] ' + name + ' 片段残留本地图片引用：' + localNames.join(', '))
		process.exit(1)
	}
	const images = new Set(localNames).size

	const readmePath = path.join(pkgDir, 'README.md')
	fs.writeFileSync(readmePath, readmeHead(name), 'utf8')

	const propsText = fs.readFileSync(path.join(SRC, 'PROPS.md'), 'utf8')
	const propsSection = sliceSection(propsText, name)
	fs.writeFileSync(path.join(pkgDir, 'PROPS.md'), propsSection ?? propsText, 'utf8')

	const limitsText = fs.readFileSync(path.join(SRC, 'LIMITS.md'), 'utf8')
	const limitsSection = sliceLimits(limitsText, titleOf(slug))
	fs.writeFileSync(path.join(pkgDir, 'LIMITS.md'), limitsSection ?? limitsText, 'utf8')
	if (limitsSection === null) { console.log('[!] ' + name + ' 的 LIMITS 分节未命中（登记册标题=' + (titleOf(slug) || '<无>') + '），退全量 copy') }

	copyIf(path.join(SRC, 'changelog.md'), path.join(pkgDir, 'changelog.md'))

	if (!copyIf(path.join(SRC, 'LICENSE'), path.join(pkgDir, 'LICENSE'))
		&& !copyIf(LICENSE_FALLBACK, path.join(pkgDir, 'LICENSE'))) {
		console.error('[x] 找不到 LICENSE（' + SRC + ' 或 colorui-x）')
		process.exit(1)
	}

	const pkg = JSON.parse(JSON.stringify(srcPkg))
	pkg.id = name
	pkg.name = name
	pkg.displayName = 'ColorUI-Shop ' + name.replace(/^cu-shop-/, '')
	pkg.version = version
	pkg.description = 'ColorUI-Shop 单件包：' + name + '（基于 ColorUI-X / uni-app x；全量包与单件包二选一）'
	pkg.files = [
		'components/',
		'types.uts',
		'utils/',
		'theme/',
		'locale/',
		'store/',
		'examples/data/',
		'examples/schema/',
		'examples/snippets/',
		'examples/FIELDS.md',
		'README.md',
		'PROPS.md',
		'LIMITS.md',
		'changelog.md',
		'LICENSE',
		'package.json'
	]
	pkg.uni_modules = pkg.uni_modules ?? {}
	pkg.uni_modules.dependencies = ['colorui-x']
	fs.writeFileSync(path.join(pkgDir, 'package.json'), JSON.stringify(pkg, null, '\t') + '\n', 'utf8')

	const check = spawnSync(process.execPath, [SINGLE_CHECK, '--dir', pkgDir, '--readme', readmePath], { encoding: 'utf8' })
	const checkOut = ((check.stdout ?? '') + (check.stderr ?? '')).trim()
	if (check.status != 0) {
		console.error('[x] ' + name + ' 单件门未通过：\n' + checkOut)
		process.exit(1)
	}

	const bytes = walkFiles(pkgDir).reduce((sum, f) => sum + fs.statSync(f).size, 0)
	console.log('[ok] ' + name + ' entities=' + entities.length + ' snippets=' + snippets + ' localImages=' + images + ' cdnImages=' + new Set(cdnNames).size + ' bytes=' + bytes)
}

const totalBytes = names.reduce((sum, name) => {
	const dir = path.join(OUT, name)
	return sum + (fs.existsSync(dir) ? walkFiles(dir).reduce((s, f) => s + fs.statSync(f).size, 0) : 0)
}, 0)

const expect = valueOf('--expect')
console.log(`DIST packages=${names.length} bytes=${totalBytes} entities=${totalEntities}`)
if (expect != '' && Number(expect) != names.length) {
	console.error('[x] packages=' + names.length + ' 与 --expect ' + expect + ' 不符')
	process.exit(1)
}

if (flagOf('--fixture') || flagOf('--p014')) {
	const p014 = flagOf('--p014')
	fs.rmSync(FIXTURE, { recursive: true, force: true })
	ensure(path.join(FIXTURE, 'pages', 'index'))
	ensure(path.join(FIXTURE, 'uni_modules'))

	fs.writeFileSync(path.join(FIXTURE, 'App.uvue'), `<script setup lang="uts">
	import { initTheme } from './uni_modules/colorui-x/store/theme.uts'
	import { initLocale } from './uni_modules/colorui-x/store/locale.uts'

	onLaunch(() => {
		initTheme()
		initLocale()
		console.log('fixture launch')
	})
</script>

<style lang="scss">
	@import './uni_modules/colorui-x/theme/base.css';
	@import './uni_modules/colorui-x/theme/layout.css';
	@import './uni_modules/colorui-x/theme/color.scss';
	@import './uni_modules/colorui-x/theme/theme.css';

	.uni-row {
		flex-direction: row;
	}

	.uni-column {
		flex-direction: column;
	}
</style>
`, 'utf8')

	fs.writeFileSync(path.join(FIXTURE, 'main.uts'), `import App from './App.uvue'

import { createSSRApp } from 'vue'
export function createApp() {
	const app = createSSRApp(App)
	return {
		app
	}
}
`, 'utf8')

	fs.writeFileSync(path.join(FIXTURE, 'pages.json'), JSON.stringify({
		pages: [{ path: 'pages/index/index', style: { navigationBarTitleText: p014 ? 'Shop P0-14' : 'Shop P0-13' } }]
	}, null, '\t') + '\n', 'utf8')

	const manifest = fs.readFileSync(path.join(ROOT, 'colorui-x', 'manifest.json'), 'utf8')
		.replace('"name" : "colorui-x"', '"name" : "' + (p014 ? 'cu-shop-p014' : 'cu-shop-fixture') + '"')
	fs.writeFileSync(path.join(FIXTURE, 'manifest.json'), manifest, 'utf8')

	copyIf(path.join(ROOT, 'colorui-x', 'uni.scss'), path.join(FIXTURE, 'uni.scss'))
	copyIf(path.join(ROOT, 'colorui-x', 'platformConfig.json'), path.join(FIXTURE, 'platformConfig.json'))

	const pageStyle = `<style lang="scss" scoped>
	@import '../../uni_modules/colorui-x/theme/token.scss';

	.fixture {
		background-color: $cu-bg-page;
	}

	.fixture__box {
		display: flex;
		flex-direction: column;
		padding: $cu-space-base;
	}

	.fixture__t {
		font-size: $cu-font-size-base;
		color: $cu-text-main;
		margin-bottom: $cu-space-sm;
	}
</style>
`
	if (!p014) {
		fs.writeFileSync(path.join(FIXTURE, 'pages', 'index', 'index.uvue'), `<template>
	<scroll-view :class="'fixture ' + themeClass" style="flex: 1" direction="vertical">
		<view class="fixture__box">
			<text class="fixture__t">P0-13 fixture：单件包独立编译</text>
			<cu-shop-config-provider>
				<text class="fixture__t">cu-shop-config-provider 渲染成功</text>
			</cu-shop-config-provider>
		</view>
	</scroll-view>
</template>

<script setup lang="uts">
	import { cuThemeRootClass, applyThemeNavigationBar } from '../../uni_modules/colorui-x/store/theme.uts'

	const themeClass = computed((): string => cuThemeRootClass())

	onShow(() => {
		applyThemeNavigationBar()
	})
</script>

` + pageStyle, 'utf8')
	} else {
		for (const suffix of ['a', 'b']) {
			const dst = path.join(FIXTURE, 'uni_modules', 'cu-shop-p014-' + suffix)
			fs.cpSync(path.join(OUT, 'cu-shop-config-provider'), dst, { recursive: true })
			const pkgPath = path.join(dst, 'package.json')
			const pkg = readJson(pkgPath)
			pkg.id = 'cu-shop-p014-' + suffix
			pkg.name = 'cu-shop-p014-' + suffix
			fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, '\t') + '\n', 'utf8')
		}
		fs.writeFileSync(path.join(FIXTURE, 'pages', 'index', 'index.uvue'), `<template>
	<scroll-view :class="'fixture ' + themeClass" style="flex: 1" direction="vertical">
		<view class="fixture__box">
			<text class="fixture__t">P0-14 双包同名类型同页：A = {{ goodsA.title }}，B = {{ goodsB.title }}</text>
		</view>
	</scroll-view>
</template>

<script setup lang="uts">
	import { ShopGoods as ShopGoodsA } from '../../uni_modules/cu-shop-p014-a/types.uts'
	import { ShopGoods as ShopGoodsB } from '../../uni_modules/cu-shop-p014-b/types.uts'
	import { cuThemeRootClass } from '../../uni_modules/colorui-x/store/theme.uts'

	const themeClass = computed((): string => cuThemeRootClass())

	const goodsA: ShopGoodsA = {
		id: 'a-1',
		title: 'A 包商品',
		subtitle: '',
		imageUrl: '',
		images: [] as string[],
		priceFen: 100,
		originPriceFen: 100,
		status: 'on',
		stock: 1,
		salesCount: 0,
		rating: 5,
		commentCount: 0,
		tags: [],
		promotions: [],
		shop: { id: 's-1', name: 'A 店', logoUrl: '' },
		favorited: false,
		deliveryFeeFen: 0
	}
	const goodsB: ShopGoodsB = {
		id: 'b-1',
		title: 'B 包商品',
		subtitle: '',
		imageUrl: '',
		images: [] as string[],
		priceFen: 200,
		originPriceFen: 200,
		status: 'on',
		stock: 1,
		salesCount: 0,
		rating: 5,
		commentCount: 0,
		tags: [],
		promotions: [],
		shop: { id: 's-2', name: 'B 店', logoUrl: '' },
		favorited: false,
		deliveryFeeFen: 0
	}
</script>

` + pageStyle, 'utf8')
	}

	fs.cpSync(BASE_X, path.join(FIXTURE, 'uni_modules', 'colorui-x'), { recursive: true })
	if (!p014) {
		fs.cpSync(path.join(OUT, 'cu-shop-config-provider'), path.join(FIXTURE, 'uni_modules', 'cu-shop-config-provider'), { recursive: true })
	}
	console.log('FIXTURE path=' + path.relative(ROOT, FIXTURE).replaceAll('\\', '/') + (p014 ? ' p014=a,b' : ''))
}
