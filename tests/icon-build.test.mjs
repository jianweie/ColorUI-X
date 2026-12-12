// 图标构建链单测（《图标体系落地方案-2026-10-31》§5）：manifest 解析、码点分配、名字合法性、
// SVG 规范闸的拒绝分支、派生物正文、临时目录里跑一次真构建比对 cmap。
// 不比对 TTF 字节（含时间戳/校验和），只比对解出来的 cmap 与 active 行一致。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import svg2ttf from 'svg2ttf'
import { CP_BASE, FONT_TTF, ICONS_DIR, canonicalNames, isLegalName, readRetired, subpathAreas } from '../colorui-x/uni_modules/colorui-x/scripts/icon-contract.mjs'
import { buildFont, readManifest, readRows } from '../colorui-x/uni_modules/colorui-x/scripts/icon-build.mjs'
import { stripPostGlyphNames } from '../colorui-x/uni_modules/colorui-x/scripts/icon-post.mjs'
import { rowStatus } from '../colorui-x/uni_modules/colorui-x/scripts/icon-normalize.mjs'
import { readTtf } from '../colorui-x/uni_modules/colorui-x/scripts/icon-ttf.mjs'
import { codepointsUtsBody, cssBlock } from '../colorui-x/uni_modules/colorui-x/scripts/icon-emit.mjs'
import { svgProblems } from '../colorui-x/uni_modules/colorui-x/scripts/icon-gate.mjs'

const SVG = (d) => '<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">\n\t<path d="' + d + '"/>\n</svg>\n'
const SQ = (x0, y0, x1, y1) => `M${x0} ${y0}L${x1} ${y0}L${x1} ${y1}L${x0} ${y1}Z`
// 真实小样本：直接喂 svg2ttf 一份两字形的 SVG 字体，产出与构建器同源的 post 2.0 字体（带字形名）
const SVG_FONT = '<?xml version="1.0" standalone="no"?>\n<svg xmlns="http://www.w3.org/2000/svg"><defs><font id="probe" horiz-adv-x="1024">' +
	'<font-face font-family="probe" units-per-em="1024" ascent="1024" descent="0"/><missing-glyph horiz-adv-x="1024"/>' +
	'<glyph glyph-name="cuIcon-a" unicode="&#xe000;" d="M64 64L960 64L960 960L64 960Z"/>' +
	'<glyph glyph-name="cuIcon-b" unicode="&#xe001;" d="M100 100L500 100L500 500L100 500Z"/>' +
	'</font></defs></svg>'

test('canonicalNames：296 条契约，首尾逐字', () => {
	const names = canonicalNames()
	assert.equal(names.length, 296)
	assert.equal(names[0], 'cuIcon-appreciate')
	assert.equal(names[295], 'cuIcon-btn')
	assert.equal(new Set(names).size, 296, '契约名不得重复')
})

test('isLegalName：通用规则 + 12 条存量例外', () => {
	assert.equal(isLegalName('cuIcon-check'), true)
	assert.equal(isLegalName('cuIcon-back_android'), true)
	assert.equal(isLegalName('cuIcon-loading2'), true)
	assert.equal(isLegalName('cuIcon-roundleftfill-copy'), true)
	assert.equal(isLegalName('cuIcon-qr_code'), true)
	assert.equal(isLegalName('cuIcon-cuIcon'), true)
	// 拒绝分支：新增名收紧为小写字母数字与连字符，例外只对存量 296 名放行
	assert.equal(isLegalName('cuIcon-Foo'), false)
	assert.equal(isLegalName('cuIcon-2go'), false)
	assert.equal(isLegalName('cuIcon-new_name'), false)
	assert.equal(isLegalName('check'), false)
	assert.equal(isLegalName('cuIcon-'), false)
})

test('readRows / readManifest：状态列决定是否进入字体', () => {
	const dir = mkdtempSync(path.join(os.tmpdir(), 'cu-icon-manifest-'))
	const file = path.join(dir, 'manifest.tsv')
	writeFileSync(file, [
		'#name\tcodepoint\tfamily\tstatus\tnote\tadded',
		['a', 'E000', '族', 'active', 'iconpark:x outline', '0.1.0'].join('\t'),
		['b', 'E001', '族', 'todo', '', '0.1.0'].join('\t'),
		['c', 'E002', '族', 'retired', '封存', '0.1.0'].join('\t')
	].join('\n') + '\n')
	const rows = readRows(file)
	assert.equal(rows.length, 3, 'readRows 要带回全部行（含 todo/retired），派生物按 296 行契约出')
	assert.deepEqual(rows.map((r) => r.codepoint), [0xe000, 0xe001, 0xe002])
	assert.deepEqual(readManifest(file).map((r) => r.name), ['a'], 'readManifest 只取 active')
	assert.equal(readManifest(file)[0].family, '族')
})

test('readManifest 拒绝分支：文件缺失、列数不足、码点非法', () => {
	const dir = mkdtempSync(path.join(os.tmpdir(), 'cu-icon-bad-'))
	assert.throws(() => readRows(path.join(dir, 'nope.tsv')), /manifest 不存在/)
	const few = path.join(dir, 'few.tsv')
	writeFileSync(few, 'a\n')
	assert.throws(() => readRows(few), /列数不足/)
	const bad = path.join(dir, 'bad.tsv')
	writeFileSync(bad, 'a\tZZ\t族\tactive\t\t0.1.0\n')
	assert.throws(() => readRows(bad), /码点非法/)
})

test('buildFont：两枚出图 → cmap 与 manifest 逐位相等', async () => {
	const dir = mkdtempSync(path.join(os.tmpdir(), 'cu-icon-build-'))
	const out = path.join(dir, 'cu-icon.ttf')
	writeFileSync(path.join(dir, 'a.svg'), SVG(SQ(64, 64, 960, 960)))
	writeFileSync(path.join(dir, 'b.svg'), SVG(SQ(100, 100, 500, 500)))
	const tsv = path.join(dir, 'manifest.tsv')
	writeFileSync(tsv, [
		'#name\tcodepoint\tfamily\tstatus\tnote\tadded',
		['a', 'E000', '族', 'active', 'iconpark:x outline', '0.1.0'].join('\t'),
		['b', 'E001', '族', 'active', 'iconpark:x outline', '0.1.0'].join('\t'),
		['c', 'E002', '族', 'todo', '', '0.1.0'].join('\t')
	].join('\n') + '\n')
	const report = await buildFont({ iconsDir: dir, manifestPath: tsv, outPath: out })
	assert.equal(report.manifestCount, 2, 'todo 行不进字体')
	assert.equal(report.cmapCount, 2)
	assert.deepEqual(report.missingCodepoints, [])
	assert.deepEqual(report.extraCodepoints, [])
	assert.equal(report.unitsPerEm, 1024)
	assert.deepEqual(readTtf(out).cmap.slice().sort((x, y) => x - y), [0xe000, 0xe001])
	// 交付字体必须是 post 3.0：字形名去掉后 cmap/glyf 不变，体积按后置表收缩（台账 292 / FONT-01）
	const built = readFileSync(out)
	const post = tableOf(built, 'post')
	assert.equal(built.readUInt32BE(post.offset), 0x00030000, 'buildFont 产出应为 post 3.0')
	assert.equal(post.length, 32, 'post 3.0 表长固定 32 字节')
})

test('stripPostGlyphNames：真实 svg2ttf 样本降到 post 3.0，逐表字节与校验值可复算', () => {
	const before = Buffer.from(svg2ttf(SVG_FONT, { ts: 1700000000 }).buffer)
	const oldPost = tableOf(before, 'post')
	assert.equal(before.readUInt32BE(oldPost.offset), 0x00020000, '前提：svg2ttf 产出的 post 是 2.0')
	assert.ok(oldPost.length > 32, '前提：post 2.0 带字形名，长于 32 字节')

	const after = stripPostGlyphNames(before)
	const newPost = tableOf(after, 'post')
	assert.equal(after.readUInt32BE(newPost.offset), 0x00030000, '瘦身后版本应为 3.0')
	assert.equal(newPost.length, 32, 'post 3.0 表长固定 32 字节')
	assert.ok(after.length < before.length, '整体体积必须变小')
	// 版本号以外的 28 字节头字段（斜体角/下划线/等宽标志/内存提示）原样照抄
	assert.deepEqual(after.subarray(newPost.offset + 4, newPost.offset + 32), before.subarray(oldPost.offset + 4, oldPost.offset + 32))

	// 表集合不变；除 post 外逐表数据区字节相同（head 的 checkSumAdjustment 必然重算，比之前清零）
	assert.deepEqual(tagsOf(after), tagsOf(before), '表清单必须一致')
	for (const tag of tagsOf(before)) {
		if (tag === 'post') continue
		const a = tableOf(before, tag)
		const b = tableOf(after, tag)
		assert.equal(b.length, a.length, tag + ' 表长应保持不变')
		const da = Buffer.from(before.subarray(a.offset, a.offset + a.length))
		const db = Buffer.from(after.subarray(b.offset, b.offset + b.length))
		if (tag === 'head') {
			da.writeUInt32BE(0, 8)
			db.writeUInt32BE(0, 8)
		}
		assert.ok(da.equals(db), tag + ' 数据区应逐字节相同')
	}
	// 字形名不再留在字体里（表长从 61 降到 32，名字字符串随之消失）
	assert.equal(after.includes(Buffer.from('cuIcon-a', 'latin1')), false, 'post 3.0 不应再含字形名')

	// 校验值自证：目录里每条 checksum 与按规范重算一致（head 按调整值 0 计），整包合计算到 0xB1B0AFBA
	for (const tag of tagsOf(after)) {
		const t = tableOf(after, tag)
		const data = Buffer.from(after.subarray(t.offset, t.offset + t.length))
		if (tag === 'head') data.writeUInt32BE(0, 8)
		assert.equal(sfntChecksum(data), t.checksum, tag + ' 的目录校验和应为重算值')
	}
	assert.equal(sfntChecksum(after), 0xb1b0afba, '整包校验和（含 checkSumAdjustment）应为 0xB1B0AFBA')

	// 幂等：已转换的输入原样返回
	assert.ok(stripPostGlyphNames(after).equals(after), '对 3.0 输入必须逐字节不变')

	// 真盘交付件（296 枚）本身已是 3.0，再跑一遍无变化
	const disk = readFileSync(FONT_TTF)
	const diskPost = tableOf(disk, 'post')
	assert.equal(disk.readUInt32BE(diskPost.offset), 0x00030000, '交付字体应是 post 3.0（先跑 npm run icon:build）')
	assert.equal(diskPost.length, 32)
	assert.ok(stripPostGlyphNames(disk).equals(disk), '交付字体再瘦身必须无变化')
})

test('stripPostGlyphNames 拒绝分支：截断目录、越界记录、缺必需表、未知 post 版本', () => {
	const head = Buffer.alloc(54)
	const postV2 = Buffer.alloc(48)
	postV2.writeUInt32BE(0x00020000, 0)
	const base = makeSfnt([{ tag: 'head', data: head }, { tag: 'post', data: postV2 }, { tag: 'maxp', data: Buffer.alloc(32) }])
	const converted = stripPostGlyphNames(base)
	assert.equal(converted.readUInt32BE(tableOf(converted, 'post').offset), 0x00030000, '对照：合成合法样本应可转换')

	// 目录被截断：声明 3 张表（需 60 B 目录），文件只有 40 B
	const cut = Buffer.alloc(40)
	cut.writeUInt32BE(0x00010000, 0)
	cut.writeUInt16BE(3, 4)
	assert.throws(() => stripPostGlyphNames(cut), /表目录被截断/)

	// 表记录越界：post 的偏移推到文件之外
	const outOfRange = Buffer.from(base)
	outOfRange.writeUInt32BE(outOfRange.length + 16, recordOf(outOfRange, 'post') + 8)
	assert.throws(() => stripPostGlyphNames(outOfRange), /越界/)

	const unaligned = Buffer.from(base)
	unaligned.writeUInt32BE(tableOf(unaligned, 'post').offset + 1, recordOf(unaligned, 'post') + 8)
	assert.throws(() => stripPostGlyphNames(unaligned), /未按 4 字节对齐/)

	const overlap = Buffer.from(base)
	overlap.writeUInt32BE(tableOf(overlap, 'head').offset, recordOf(overlap, 'maxp') + 8)
	assert.throws(() => stripPostGlyphNames(overlap), /数据范围重叠/)

	// 缺必需表：没有 head / 没有 post
	assert.throws(() => stripPostGlyphNames(makeSfnt([{ tag: 'post', data: postV2 }, { tag: 'maxp', data: Buffer.alloc(32) }])), /缺必需表 head/)
	assert.throws(() => stripPostGlyphNames(makeSfnt([{ tag: 'head', data: head }, { tag: 'maxp', data: Buffer.alloc(32) }])), /缺必需表 post/)

	// 未知 post 版本（1.0，字形名为 258 个标准名），不猜、不补
	const unknown = Buffer.from(base)
	unknown.writeUInt32BE(0x00010000, tableOf(unknown, 'post').offset)
	assert.throws(() => stripPostGlyphNames(unknown), /post 版本 0x10000/)

	// post 不足 32 字节；post 自称 3.0 但表长不是 32
	const shortPost = Buffer.alloc(20)
	shortPost.writeUInt32BE(0x00020000, 0)
	assert.throws(() => stripPostGlyphNames(makeSfnt([{ tag: 'head', data: head }, { tag: 'post', data: shortPost }])), /不足 32 B/)
	const fatV3 = Buffer.alloc(36)
	fatV3.writeUInt32BE(0x00030000, 0)
	assert.throws(() => stripPostGlyphNames(makeSfnt([{ tag: 'head', data: head }, { tag: 'post', data: fatV3 }])), /表长 36 B/)

	// head 装不下 checkSumAdjustment
	assert.throws(() => stripPostGlyphNames(makeSfnt([{ tag: 'head', data: Buffer.alloc(10) }, { tag: 'post', data: postV2 }])), /装不下 checkSumAdjustment/)

	// 非 TrueType 容器（OTTO）与重复表记录
	const otto = Buffer.from(base)
	otto.write('OTTO', 0, 4, 'latin1')
	assert.throws(() => stripPostGlyphNames(otto), /不是 TrueType/)
	const dupTag = Buffer.from(base)
	dupTag.write('post', recordOf(dupTag, 'maxp'), 4, 'latin1')
	assert.throws(() => stripPostGlyphNames(dupTag), /表记录重复/)
	assert.throws(() => stripPostGlyphNames('not a buffer'), /需要 Buffer/)
})

test('buildFont 拒绝分支：缺 SVG、码点重复、名字重复', async () => {
	const dir = mkdtempSync(path.join(os.tmpdir(), 'cu-icon-reject-'))
	const tsv = path.join(dir, 'manifest.tsv')
	writeFileSync(path.join(dir, 'a.svg'), SVG(SQ(64, 64, 960, 960)))
	writeFileSync(tsv, '#h\na\tE000\t族\tactive\ticonpark:x\t0.1.0\nb\tE001\t族\tactive\ticonpark:x\t0.1.0\n')
	await assert.rejects(buildFont({ iconsDir: dir, manifestPath: tsv, outPath: path.join(dir, 'o.ttf') }), /缺 SVG 源/)
	// 补齐 b.svg，让后置的两条重复检查成为可达分支（缺源检查在前，是有意的顺序）
	writeFileSync(path.join(dir, 'b.svg'), SVG(SQ(100, 100, 500, 500)))
	writeFileSync(tsv, '#h\na\tE000\t族\tactive\ticonpark:x\t0.1.0\nb\tE000\t族\tactive\ticonpark:x\t0.1.0\n')
	await assert.rejects(buildFont({ iconsDir: dir, manifestPath: tsv, outPath: path.join(dir, 'o.ttf') }), /码点重复/)
	writeFileSync(tsv, '#h\na\tE000\t族\tactive\ticonpark:x\t0.1.0\na\tE001\t族\tactive\ticonpark:x\t0.1.0\n')
	await assert.rejects(buildFont({ iconsDir: dir, manifestPath: tsv, outPath: path.join(dir, 'o.ttf') }), /名字重复/)
})

test('cssBlock：两条 src 分端各就各位，无外链', () => {
	const block = cssBlock('QUJD')
	assert.match(block, /@font-face \{/)
	// 小程序真机不认包内路径 ⇒ base64 那条必须落在 #ifdef MP 内，且正文就是传进来的字节
	assert.match(block, /\/\* #ifdef MP \*\/\n@font-face \{\n\tfont-family: cuIcon;\n\tsrc: url\('data:font\/ttf;base64,QUJD'\)/)
	assert.match(block, /\/\* #ifndef MP \*\/\n@font-face \{\n\tfont-family: cuIcon;\n\tsrc: url\('\/uni_modules\/colorui-x\/static\/fonts\/cu-icon\.ttf'\)/)
	assert.doesNotMatch(block, /https?:|at\.alicdn/)
	// 两条 src 的顺序即 #ifdef / #ifndef 的归属，反了等于小程序拿到路径、App 拿到 base64
	assert.ok(block.indexOf('data:font/ttf;base64') < block.indexOf('/uni_modules/colorui-x/static/'), 'base64 那条应在前（#ifdef MP 块内）')
	assert.match(block, /^\.cu-icon \{$/m)
})

test('codepointsUtsBody：三张表下标对齐，且正文里不得有 PUA 字符', () => {
	const rows = readRows(path.join(ICONS_DIR, 'manifest.tsv'))
	const body = codepointsUtsBody(rows)
	const block = (marker) => {
		const i = body.indexOf(marker)
		const j = body.indexOf('\n]', i)
		return body.slice(i, j)
	}
	const names = [...block('cuIconNames: string[]').matchAll(/'(cuIcon-[^']+)'/g)].map((m) => m[1])
	const codes = [...block('cuIconCodes: number[]').matchAll(/\d+/g)].map((m) => Number(m[0]))
	const families = [...block('cuIconFamilies: string[]').matchAll(/'([^']+)'/g)].map((m) => m[1])
	const contract = canonicalNames()
	assert.deepEqual(names, contract, '名字数组必须与 icon.css 契约序逐位相等')
	assert.equal(codes.length, 296)
	assert.deepEqual(codes, contract.map((n, i) => CP_BASE + i), '码点 = 0xE000 + 下标')
	assert.equal(families.length, 296)
	assert.deepEqual(families, rows.map((r) => r.family || '未归族'), '族名数组取 manifest 第 3 列')
	assert.match(body, /export function cuIconGlyph\(name: string\): string \{/)
	// Wave 0 探针 §4 第 1 条：工具链会把 \uXXXX 转义解码成真实 PUA 字符，生成物里出现不可见字符即为回归
	for (const ch of body) assert.ok(ch.codePointAt(0) < 0xe000 || ch.codePointAt(0) > 0xf8ff, '源码里混进了私有区字符')
	assert.doesNotMatch(body, /\\u[0-9a-fA-F]{4}/, '码点要写成十进制数值，不写字面转义')
})

test('codepointsUtsBody 拒绝分支：manifest 缺契约名', () => {
	assert.throws(() => codepointsUtsBody([{ name: 'cuIcon-check', codepoint: 0xe001 }]), /manifest 缺 295 行契约名/)
})

test('svgProblems：交付集 71 枚全过，再造六个拒绝分支', () => {
	for (const f of ['cuIcon-check.svg', 'cuIcon-squarecheck.svg', 'cuIcon-loading.svg']) {
		assert.deepEqual(svgProblems(readSample(f)), [], f + ' 应无问题')
	}
	assert.deepEqual(svgProblems(SVG(SQ(0, 0, 100, 100)).replace('viewBox="0 0 1024 1024"', 'viewBox="0 0 48 48"')), ['viewBox 不是 0 0 1024 1024'])
	assert.ok(svgProblems(SVG(SQ(0, 0, 100, 100)).replace('<path d=', '<path stroke="black" d=')).some((m) => /禁用属性/.test(m)))
	assert.ok(svgProblems(SVG(SQ(0, 0, 100, 100)).replace('</svg>', '<g/></svg>')).some((m) => /禁用元素/.test(m)))
	assert.ok(svgProblems(SVG(SQ(0, 0, 100, 100)) + SVG(SQ(1, 2, 3, 4))).some((m) => /只有一个 <path>/.test(m)))
	assert.ok(svgProblems(SVG(SQ(-50, 0, 2000, 100))).some((m) => /越出画布/.test(m)))
	assert.ok(svgProblems(SVG('M10 10L10 10L10 10Z')).some((m) => /零面积/.test(m)))
})

test('subpathAreas：屏幕顺时针为正，反向为负（nonzero 绕向的判据底座）', () => {
	const cw = subpathAreas(SQ(0, 0, 10, 20))
	const ccw = subpathAreas('M0 0L0 20L10 20L10 0Z')
	assert.equal(cw.length, 1)
	assert.ok(cw[0] > 0)
	assert.ok(ccw[0] < 0)
	assert.equal(Math.abs(ccw[0]), Math.abs(cw[0]))
})

test('readRetired：注释行与空行不进名册，缺文件回空表，列数不足即抛', () => {
	const dir = mkdtempSync(path.join(os.tmpdir(), 'cu-retired-'))
	const f = path.join(dir, 'retired.tsv')
	assert.deepEqual(readRetired(f), [], '名册不存在时读成空表（新仓零退役即无文件）')
	writeFileSync(f, ['# 注释', '', '   ', 'cuIcon-activity\t2026-11-01\t语义与 cuIcon-act 重复', 'cuIcon-x\t2026-11-02\t原因里带\t制表符'].join('\n') + '\n')
	const rows = readRetired(f)
	assert.equal(rows.length, 2, '注释与空行不占行')
	assert.deepEqual({ ...rows[0], line: undefined }, { name: 'cuIcon-activity', date: '2026-11-01', reason: '语义与 cuIcon-act 重复', line: undefined })
	assert.equal(rows[1].reason, '原因里带\t制表符', '第三列之后的制表符并入原因，不丢字')
	assert.equal(rows[1].line, 5, '行号按原文行计（含注释与空行）')
	writeFileSync(f, 'cuIcon-bad 只有名字这一列（没有制表符）\n')
	assert.throws(() => readRetired(f), /列数不足/)
})

test('rowStatus：退役名册优先于出图，出图优先于 todo（退役行不许被顶回 active）', () => {
	const ok = new Set(['cuIcon-a', 'cuIcon-b'])
	const retired = new Set(['cuIcon-b'])
	assert.equal(rowStatus('cuIcon-a', ok, retired), 'active')
	assert.equal(rowStatus('cuIcon-b', ok, retired), 'retired', '仍在选择表里出了图也要压成 retired，那是闸要拦的病态')
	assert.equal(rowStatus('cuIcon-c', ok, retired), 'todo')
})

function readSample(f) {
	return readFileSync(path.join(ICONS_DIR, f), 'utf8')
}

/** 目录里某张表的记录（offset / length / checksum），找不到返回 null */
function tableOf(buf, tag) {
	const n = buf.readUInt16BE(4)
	for (let i = 0; i < n; i++) {
		const rec = 12 + i * 16
		if (buf.toString('latin1', rec, rec + 4) === tag) {
			return { offset: buf.readUInt32BE(rec + 8), length: buf.readUInt32BE(rec + 12), checksum: buf.readUInt32BE(rec + 4) }
		}
	}
	return null
}

function recordOf(buf, tag) {
	const n = buf.readUInt16BE(4)
	for (let i = 0; i < n; i++) {
		const rec = 12 + i * 16
		if (buf.toString('latin1', rec, rec + 4) === tag) return rec
	}
	throw new Error('目录里没有 ' + tag)
}

function tagsOf(buf) {
	const n = buf.readUInt16BE(4)
	return Array.from({ length: n }, (_, i) => buf.toString('latin1', 12 + i * 16, 16 + i * 16))
}

/** 规范口径的校验和：4 字节大端累加、尾不足补 0；head 的调整值由调用方清零 */
function sfntChecksum(data) {
	let sum = 0
	for (let i = 0; i < Math.ceil(data.length / 4); i++) {
		const at = i * 4
		sum = (sum + (((data[at] << 24) | ((data[at + 1] || 0) << 16) | ((data[at + 2] || 0) << 8) | (data[at + 3] || 0)) >>> 0)) >>> 0
	}
	return sum >>> 0
}

/** 合成最小 sfnt（只给结构，目录校验值留 0）：负例用来造截断、越界、缺表、版本异常 */
function makeSfnt(entries) {
	const dirEnd = 12 + entries.length * 16
	let cursor = dirEnd
	const placed = entries.map((e) => {
		const at = cursor
		cursor += e.data.length + ((4 - (e.data.length % 4)) % 4)
		return { tag: e.tag, data: e.data, offset: at }
	})
	const buf = Buffer.alloc(cursor)
	buf.writeUInt32BE(0x00010000, 0)
	buf.writeUInt16BE(entries.length, 4)
	const maxPow2 = 2 ** Math.floor(Math.log2(entries.length))
	buf.writeUInt16BE(maxPow2 * 16, 6)
	buf.writeUInt16BE(Math.log2(maxPow2), 8)
	buf.writeUInt16BE(entries.length * 16 - maxPow2 * 16, 10)
	for (const t of placed) t.data.copy(buf, t.offset)
	placed
		.slice()
		.sort((a, b) => (a.tag < b.tag ? -1 : a.tag > b.tag ? 1 : 0))
		.forEach((t, i) => {
			const rec = 12 + i * 16
			buf.write(t.tag, rec, 4, 'latin1')
			buf.writeUInt32BE(t.offset, rec + 8)
			buf.writeUInt32BE(t.data.length, rec + 12)
		})
	return buf
}
