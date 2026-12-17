// 生成镜像式单件包到仓库根 dist/uni_modules/（方案 §3.4）。
//   node colorui-x/packages/colorui-promo-x/scripts/promo-dist.mjs
//   PROMO_INCLUDE_PROBE=1 node ...   # 连 R0 探针件一起生成
// 组件真源在 colorui-x/pages/promo，包元数据在 colorui-x/packages/colorui-promo-x。
// 规则：每包 = 一件组件 + 全量共享代码副本；组件源码与 import 路径零改写；版本与全量包锁步。
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const SRC = path.resolve(HERE, '..')
const ROOT = path.resolve(SRC, '../../..')
const SOURCE = path.join(ROOT, 'colorui-x', 'pages', 'promo')
// CUX_DIST_DIR 可覆盖输出目录：测试用系统临时目录，避免写共享 dist/（台账 223/257）。
const OUT = process.env.CUX_DIST_DIR
	? path.resolve(process.env.CUX_DIST_DIR)
	: path.join(ROOT, 'dist', 'uni_modules')
const LICENSE_FALLBACK = path.join(ROOT, 'colorui-x', 'uni_modules', 'colorui-x', 'LICENSE')
const PROBE = 'cu-promo-probe'
const INCLUDE_PROBE = process.env.PROMO_INCLUDE_PROBE === '1'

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
	console.error('[x] colorui-promo-x/package.json 缺少 version')
	process.exit(1)
}

const componentRoot = path.join(SOURCE, 'components')
const names = fs.readdirSync(componentRoot, { withFileTypes: true })
	.filter((d) => d.isDirectory() && /^cu-promo-[a-z0-9-]+$/.test(d.name))
	.map((d) => d.name)
	.filter((n) => INCLUDE_PROBE || n != PROBE)
	.sort()
if (names.length == 0) {
	console.error('[x] components/ 下没有可生成的 cu-promo-* 组件（探针件需 PROMO_INCLUDE_PROBE=1）')
	process.exit(1)
}

const readmeOf = (name) => `安装 \`${name}\` 单件包与安装 \`colorui-promo-x\` 全量包**二选一**，不要同时装。

# ${name}

ColorUI-Promo-X 单件包（版本 ${version}），由 \`promo-dist.mjs\` 从 \`colorui-x/pages/promo\` 生成，请勿手改。

## 安装前提

1. 先安装完整 \`colorui-x\`；本包只声明依赖，不复制 \`colorui-x\`。
2. 把本文件夹放进宿主项目的 \`uni_modules/\` 下，easycom 自动扫描后即可用 \`<${name}>\`。
3. **全量包与单件包二选一**：同一组件不要同时安装 \`colorui-promo-x\` 与 \`${name}\`。

## 内容

- \`components/${name}/${name}.uvue\`：本件组件源码（与全量包字节一致）。
- \`types.uts\` / \`utils/\` / \`theme/\`：共享代码副本。
- \`examples/snippets/${name}.uvue.txt\`：本件示例片段。
`

const propsOf = (name) => `# ${name} 属性与事件

由 \`promo-dist.mjs\` 生成。当前版本（${version}）的 props / events / slots 以 \`components/${name}/${name}.uvue\` 源码与全量包文档为准。
`

const limitsOf = (name) => `# ${name} 平台与行为限制

平台与行为限制沿用 \`colorui-x/packages/colorui-promo-x/LIMITS.md\`；本单件包只含 \`${name}\` 一件组件。
`

const changelogOf = (name) => `# changelog

## ${version}（与全量包锁步）

- 由 \`promo-dist.mjs\` 生成 \`${name}\` 单件包。
`

// 只清理自己的目标目录；dist/uni_modules 下其它模块（如并行会话的 cu-shop-* / cu-bingo-*）不动。
ensure(OUT)
for (const ent of fs.readdirSync(OUT, { withFileTypes: true })) {
	if (ent.isDirectory() && /^cu-promo-/.test(ent.name)) {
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

	if (!copyIf(path.join(SOURCE, 'types.uts'), path.join(pkgDir, 'types.uts'))) {
		console.error('[x] ' + name + '：全量模块缺少 types.uts')
		process.exit(1)
	}
	copyDirIf(path.join(SOURCE, 'utils'), path.join(pkgDir, 'utils'))
	copyDirIf(path.join(SOURCE, 'theme'), path.join(pkgDir, 'theme'))

	const snippetRel = 'examples/snippets/' + name + '.uvue.txt'
	if (!copyIf(path.join(SOURCE, snippetRel), path.join(pkgDir, snippetRel))) {
		console.error('[x] ' + name + ' 缺少示例片段 ' + snippetRel)
		process.exit(1)
	}

	fs.writeFileSync(path.join(pkgDir, 'README.md'), readmeOf(name), 'utf8')
	fs.writeFileSync(path.join(pkgDir, 'PROPS.md'), propsOf(name), 'utf8')
	fs.writeFileSync(path.join(pkgDir, 'LIMITS.md'), limitsOf(name), 'utf8')
	fs.writeFileSync(path.join(pkgDir, 'changelog.md'), changelogOf(name), 'utf8')
	if (!copyIf(path.join(SRC, 'LICENSE'), path.join(pkgDir, 'LICENSE'))
		&& !copyIf(LICENSE_FALLBACK, path.join(pkgDir, 'LICENSE'))) {
		console.error('[x] 找不到 LICENSE（' + SRC + ' 或 colorui-x）')
		process.exit(1)
	}

	const pkg = JSON.parse(JSON.stringify(srcPkg))
	pkg.id = name
	pkg.name = name
	pkg.displayName = 'ColorUI 大促 X ' + name.replace(/^cu-promo-/, '')
	pkg.version = version
	pkg.description = 'ColorUI-Promo-X 单件包：' + name + '（基于 ColorUI-X / uni-app x；全量包与单件包二选一）'
	pkg.uni_modules = {
		dependencies: ['colorui-x'],
		encrypt: []
	}
	fs.writeFileSync(path.join(pkgDir, 'package.json'), JSON.stringify(pkg, null, '\t') + '\n', 'utf8')

	console.log('[ok] ' + name + '  v' + version)
}

console.log('[ok] 已生成 ' + names.length + ' 个单件包到 ' + path.relative(ROOT, OUT).replaceAll('\\', '/'))
