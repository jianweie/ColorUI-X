// 生成镜像式单件包到仓库根 dist/uni_modules/（方案 §2.9）。
//   node colorui-x/packages/colorui-bingo-x/scripts/bingo-dist.mjs
// 包元数据在 packages/colorui-bingo-x；组件源码在 pages/bingo；产物可再生、不入库。
// 规则：每个包 = 一件组件 + 全量共享代码副本；组件源码与 import 路径零改写；版本与全量包锁步。
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const SRC = path.resolve(HERE, '..')
const ROOT = path.resolve(SRC, '../../..')
const SOURCE = path.join(ROOT, 'colorui-x', 'pages', 'bingo')
// CUX_DIST_DIR 可覆盖输出目录（与 promo-dist 同一变量）：测试/按库发行时可落到临时目录或独立目录。
const OUT = process.env.CUX_DIST_DIR
	? path.resolve(process.env.CUX_DIST_DIR)
	: path.join(ROOT, 'dist', 'uni_modules')
const LICENSE_FALLBACK = path.join(ROOT, 'colorui-x', 'uni_modules', 'colorui-x', 'LICENSE')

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

const srcPkg = readJson(path.join(SRC, 'package.json'))
const version = srcPkg.version
if (typeof version != 'string' || version.length == 0) {
	console.error('[x] colorui-bingo-x/package.json 缺少 version')
	process.exit(1)
}

const componentRoot = path.join(SOURCE, 'components')
const names = fs.readdirSync(componentRoot, { withFileTypes: true })
	.filter((d) => d.isDirectory() && /^cu-bingo-[a-z0-9-]+$/.test(d.name))
	.map((d) => d.name)
	.sort()
if (names.length == 0) {
	console.error('[x] components/ 下没有 cu-bingo-* 组件')
	process.exit(1)
}

const staticRefsOf = (text) => {
	const refs = new Set()
	const re = /(?:\.\.\/)+static\/([A-Za-z0-9_./-]+\.(?:png|jpe?g|gif|webp|svg))/g
	let m
	while ((m = re.exec(text)) != null) { refs.add(m[1]) }
	return [...refs].sort()
}

const readmeOf = (name) => {
	const head = `# ${name}

ColorUI-Bingo-X 单件包（版本 ${version}），由 \`bingo-dist.mjs\` 从 \`colorui-x/pages/bingo\` 现行源码生成，请勿手改。

## 安装前提

1. 先安装完整 \`colorui-x\`；本包只声明依赖，不复制 \`colorui-x\`。
2. 把本文件夹放进宿主项目的 \`uni_modules/\` 下，easycom 自动扫描后即可用 \`<${name}>\`。
3. **全量包与单件包二选一**：同一组件不要同时安装 \`colorui-bingo-x\` 与 \`${name}\`，否则 easycom 会扫到同名标签。

## 内容

- \`components/${name}/${name}.uvue\`：本件组件源码（与全量包字节一致）。
- \`types.uts\` / \`utils/\` / \`store/\` / \`theme/\`：共享代码副本（存在才复制）。
- \`static/\`：只放本件引用到的素材（存在引用才创建）。
- \`examples/\`：奖品数据切片与 schema。
- \`PROPS.md\` / \`LIMITS.md\` / \`changelog.md\`：属性汇总、平台限制与变更记录。

`
	const apiDoc = path.join(ROOT, '..', 'docs', '01-交付与接入', 'bingo-api', name.replace(/^cu-bingo-/, '') + '.md')
	if (fs.existsSync(apiDoc)) {
		const body = fs.readFileSync(apiDoc, 'utf8').replace(/^# .*\r?\n/, '')
		return head + '## 用法、Props、Events 与 Methods\n' + body
	}
	return head
}

const propsOf = (name) => `# ${name} 属性与事件

由 \`bingo-dist.mjs\` 生成。props / events / methods 见本包 \`README.md\` 的「用法、Props、Events 与 Methods」一节；默认值与类型以 \`components/${name}/${name}.uvue\` 的 \`defineProps\` 为准。
`

// 只清理自己的目标目录；dist/uni_modules 下其它模块（如并行会话的 cu-promo-* / cu-shop-*）不动。
ensure(OUT)
for (const ent of fs.readdirSync(OUT, { withFileTypes: true })) {
	if (ent.isDirectory() && /^cu-bingo-/.test(ent.name)) {
		fs.rmSync(path.join(OUT, ent.name), { recursive: true, force: true })
	}
}

for (const name of names) {
	const pkgDir = path.join(OUT, name)
	ensure(pkgDir)

	const compSrc = path.join(componentRoot, name)
	const compFile = path.join(compSrc, name + '.uvue')
	if (!fs.existsSync(compFile)) {
		console.error('[x] ' + name + ' 缺少组件入口 ' + name + '.uvue')
		process.exit(1)
	}
	fs.cpSync(compSrc, path.join(pkgDir, 'components', name), { recursive: true })

	copyIf(path.join(SOURCE, 'types.uts'), path.join(pkgDir, 'types.uts'))
	copyDirIf(path.join(SOURCE, 'utils'), path.join(pkgDir, 'utils'))
	copyDirIf(path.join(SOURCE, 'store'), path.join(pkgDir, 'store'))
	copyDirIf(path.join(SOURCE, 'theme'), path.join(pkgDir, 'theme'))

	const refs = staticRefsOf(fs.readFileSync(compFile, 'utf8'))
	if (refs.length > 0) {
		for (const rel of refs) {
			const from = path.join(SOURCE, 'static', rel)
			if (!copyIf(from, path.join(pkgDir, 'static', rel))) {
				console.error('[!] ' + name + ' 引用的素材不存在：static/' + rel)
			}
		}
	}

	fs.writeFileSync(path.join(pkgDir, 'README.md'), readmeOf(name), 'utf8')
	fs.writeFileSync(path.join(pkgDir, 'PROPS.md'), propsOf(name), 'utf8')
	copyIf(path.join(SRC, 'LIMITS.md'), path.join(pkgDir, 'LIMITS.md'))
	copyIf(path.join(SRC, 'changelog.md'), path.join(pkgDir, 'changelog.md'))

	const exDir = path.join(pkgDir, 'examples')
	copyIf(path.join(SOURCE, 'examples', 'data', 'prizes.json'), path.join(exDir, 'data', 'prizes.json'))
	copyIf(path.join(SOURCE, 'examples', 'schema', 'bingo-prize.schema.json'), path.join(exDir, 'schema', 'bingo-prize.schema.json'))
	if (fs.existsSync(exDir)) {
		fs.writeFileSync(path.join(exDir, 'README.md'), '奖池数据结构切片：`data/prizes.json` 与 `schema/bingo-prize.schema.json`（全 12 件共用）。演示页与 mock 生成物不入单件包。\n', 'utf8')
	}
	if (!copyIf(path.join(SRC, 'LICENSE'), path.join(pkgDir, 'LICENSE'))
		&& !copyIf(LICENSE_FALLBACK, path.join(pkgDir, 'LICENSE'))) {
		console.error('[x] 找不到 LICENSE（' + SRC + ' 或 colorui-x）')
		process.exit(1)
	}

	const pkg = JSON.parse(JSON.stringify(srcPkg))
	pkg.id = name
	pkg.name = name
	pkg.displayName = 'ColorUI-Bingo-X ' + name.replace(/^cu-bingo-/, '')
	pkg.version = version
	pkg.description = 'ColorUI-Bingo-X 单件包：' + name + '（基于 ColorUI-X / uni-app x；全量包与单件包二选一）'
	pkg.uni_modules = pkg.uni_modules ?? {}
	const deps = Array.isArray(pkg.uni_modules.dependencies) ? pkg.uni_modules.dependencies : []
	if (!deps.includes('colorui-x')) { deps.unshift('colorui-x') }
	pkg.uni_modules.dependencies = deps
	fs.writeFileSync(path.join(pkgDir, 'package.json'), JSON.stringify(pkg, null, '\t') + '\n', 'utf8')

	console.log('[ok] ' + name + '  v' + version + '  素材引用 ' + refs.length + ' 个')
}

console.log('[ok] 已生成 ' + names.length + ' 个单件包到 ' + path.relative(ROOT, OUT).replaceAll('\\', '/'))
