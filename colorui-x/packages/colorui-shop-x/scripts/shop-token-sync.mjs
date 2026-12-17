// 只读同步检查（R0-1）：Shop 尺寸 token 必须与 colorui-x 同档值一致，颜色必须引用同名 --cu-* 且兜底 hex 一致。
// 跨模块不共享 SCSS，变量漂移只能在脚本层拦；本脚本不写盘。
import fs from 'node:fs'
import path from 'node:path'

const HERE = import.meta.dirname
const SHOP_FILE = path.resolve(HERE, '../../../common/shop/theme/shop-token.scss')
const BASE_FILE = path.resolve(HERE, '../../../uni_modules/colorui-x/theme/token.scss')

function parse(file, prefix) {
	const map = new Map()
	for (const raw of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
		const line = raw.replace(/\/\/.*$/, '').trim()
		if (!line.startsWith('$' + prefix + '-')) continue
		const m = line.match(/^\$([\w-]+):\s*(.+?);$/)
		if (m) map.set(m[1], m[2].trim())
	}
	return map
}

const shop = parse(SHOP_FILE, 'shop')
const base = parse(BASE_FILE, 'cu')
const fails = []

const SIZES = [
	['shop-font-xs', 'cu-font-size-xs'],
	['shop-font-sm', 'cu-font-size-sm'],
	['shop-font-base', 'cu-font-size-base'],
	['shop-font-md', 'cu-font-size-md'],
	['shop-font-lg', 'cu-font-size-lg'],
	['shop-font-xl', 'cu-font-size-xl'],
	['shop-space-0', 'cu-space-0'],
	['shop-space-xs', 'cu-space-xs'],
	['shop-space-sm', 'cu-space-sm'],
	['shop-space-base', 'cu-space-base'],
	['shop-space-lg', 'cu-space-lg'],
	['shop-space-xl', 'cu-space-xl'],
	['shop-radius-none', 'cu-radius-none'],
	['shop-radius-base', 'cu-radius-base'],
	['shop-radius-md', 'cu-radius-md'],
	['shop-radius-lg', 'cu-radius-lg'],
	['shop-radius-circle', 'cu-radius-circle'],
	['shop-radius-round', 'cu-radius-round']
]

for (const [s, c] of SIZES) {
	const sv = shop.get(s)
	const cv = base.get(c)
	if (!sv) fails.push(`缺 $${s}`)
	else if (!cv) fails.push(`缺 $${c}`)
	else if (sv !== cv) fails.push(`$${s}=${sv} ≠ $${c}=${cv}`)
}

const COLORS = [...shop.entries()].filter(([, v]) => v.startsWith('var(')).map(([k]) => k)
for (const s of COLORS) {
	const sv = shop.get(s)
	const m = sv.match(/^var\(--cu-([\w-]+),\s*(#[0-9a-fA-F]{3,8})\)$/)
	if (!m) { fails.push(`$${s} 不是 var(--cu-*, 兜底) 形态：${sv}`); continue }
	const ref = `cu-${m[1]}`
	const bv = base.get(ref)
	if (!bv) { fails.push(`$${s} 引用未定义 $${ref}`); continue }
	const bm = bv.match(/^var\(--cu-[\w-]+,\s*(#[0-9a-fA-F]{3,8})\)$/)
	if (!bm) { fails.push(`$${ref} 不是 var(--cu-*, 兜底) 形态：${bv}`); continue }
	if (m[2].toLowerCase() !== bm[1].toLowerCase()) fails.push(`$${s} 兜底 ${m[2]} ≠ $${ref} 兜底 ${bm[1]}`)
}

if (COLORS.length !== 13) fails.push(`颜色 token 应为 13，实读 ${COLORS.length}`)
if (shop.size !== 39) fails.push(`$shop-* 应为 39，实读 ${shop.size}`)

const checked = SIZES.length + 13
if (fails.length) {
	for (const f of fails) console.log('FAIL ' + f)
	console.log(`FAIL token-sync checked=${checked} mismatch=${fails.length}`)
	process.exit(1)
}
console.log(`PASS token-sync checked=${checked} mismatch=0`)
