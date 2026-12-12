# colorui-bingo-x 内置素材（R2-5 + R3-6 出图，R6 修订）

24 张中性 PNG（12 奖品 + 12 道具），服务默认风格 A「现代扁平节庆」。六套风格的专属素材不入主包（台账 101）。

- 格式：PNG-24（RGBA8）透明底，按 2x 出图；12 张奖品 256×256、12 张道具 320×320（唯一例外 S15 `prop-giftbox-lid.png` 320×92，理由见「生成方式」的盒盖重画条）。
- 体积：合计 319,248 字节（≈312KB），单张最大 38,016 字节（`prize-star.png`），全部在单张 ≤40KB / 24 张 ≤900KB 的份额内。
- 兜底：任一槽位缺图时组件走纯 CSS 造型，不得空白（组件侧已实现）。

## 生成方式

- 前 18 张（S01–S18）由 AI 生成（Qoder ImageGen，2026-10-30），两张总表：
  - `vibe_images/bingo-prizes-sheet_1793376264794_7abb4c2a.png`（12 个奖品）
  - `vibe_images/bingo-props-sheet_1793376307575_f99d5106.png`（6 个道具）
- 后 6 张（S19–S24）为手绘程序化生成（2026-10-31）：按四个组件的 CSS 造型 1:1 复刻，超采样 4× 抗锯齿，脚本 `docs/04-测试与验收/实测记录/Bingo-2026-10-30/_tools/draw_props.mjs`（纯 Node，无第三方依赖）。爪子的待机 / 抓取两态由同一几何参数只改爪臂角度生成，保证成对一致。
- 切图与压缩由纯 Node 管线完成：`docs/04-测试与验收/实测记录/Bingo-2026-10-30/_tools/slice_assets.mjs`（无第三方依赖）。
  流程：抹水印 → 从画布四边泛洪去白底（只去外部背景，保留图标内部白色高光）→ 连通域切分（面积 ≥200，邻近合并 pad 24，合并后面积 ≥3000）→ 按 11% 外扩成正方形 → 面积平均 + 预乘 alpha 缩放 → 超过 40KB 时中位切分量化（K=64/48/32/24 逐档下调）+ alpha 9 级量化 → RGBA8 PNG 重编码。
- 边缘残片清除（2026-10-31，台账 169）：切图的正方形取景框按 11% 外扩后会带进相邻格子的碎片，贴到画布四边。`docs/04-测试与验收/实测记录/Bingo-2026-10-30/_tools/fix_edges.mjs` 按「主体不贴边 → 凡 bbox 落在四边 3px 带内的连通域即残片」整块擦除，并清掉无 `alpha≥8` 邻居的孤立半透明淡边；未贴边的小连通域（蛋壳碎块、星火、盒内物）属主体造型，一律保留。5 张受影响素材各擦 1 块（144–532 px），`edges_verify.mjs` 逐像素复核确认差异全部落在残片 bbox 内、主体 RGBA 未动一个字节。
- 盒盖重画（2026-10-31，台账 120）：S15 原图与 S13/S14 不同套两处——① 配色：AI 总表切出的这张是米白盒身 + 金结，而 S13/S14 是红盒身 + 金丝带 + 米白结；② 几何：`cu-bingo-gift-box__lid` 槽位是 104% 宽 × 30% 高的扁带（默认 160×160 台 ⇒ 166×48，约 3.47:1），而 `__fill` 用 `mode="aspectFit"`，320×320 方图只能被缩到 48×48 落在带子正中，永远铺不满。故按 CSS 造型 1:1 重画一张 320×92（长边仍 2x，短边对齐槽位比例）的宽扁红盖，脚本 `docs/04-测试与验收/实测记录/Bingo-2026-10-30/_tools/draw_giftbox_lid.mjs`（纯 Node，无第三方依赖），配色直接取 `palette_probe.mjs` 对 S13/S14 实测的众数色（描边 `#402412`、主面 `#f15344`、下檐 `#ca392b`、丝带 `#fbbb3c`、结体 `#f6e3bf`）。出图内置四边 3px 带零贴边硬闸，不通过不落盘。这是 24 张里唯一一张非正方形素材。
- 无第三方图库素材；不含 SVG / WebP / `filter` / `background-image`。

## 逐张清单

| 文件 | 尺寸 | 字节 | 槽位 | 用途 |
|---|---|---|---|---|
| `prize-coupon.png` | 256×256 | 32,645 | S01 | 优惠券奖品；抽奖格 / 转盘 / 奖品位 |
| `prize-redpacket.png` | 256×256 | 9,335 | S02 | 红包奖品 |
| `prize-gift.png` | 256×256 | 11,752 | S03 | 礼盒奖品 |
| `prize-coin.png` | 256×256 | 9,235 | S04 | 金币 / 积分奖品 |
| `prize-ticket.png` | 256×256 | 32,805 | S05 | 电影票 / 券类奖品 |
| `prize-star.png` | 256×256 | 38,016 | S06 | 星星 / 好运奖品 |
| `prize-trophy.png` | 256×256 | 12,802 | S07 | 奖杯奖品 |
| `prize-phone.png` | 256×256 | 27,716 | S08 | 手机奖品 |
| `prize-headphone.png` | 256×256 | 16,554 | S09 | 耳机奖品 |
| `prize-coffee.png` | 256×256 | 10,633 | S10 | 咖啡 / 饮品奖品 |
| `prize-cake.png` | 256×256 | 12,134 | S11 | 蛋糕 / 甜品奖品 |
| `prize-mystery.png` | 256×256 | 10,556 | S12 | 神秘礼 / 谢谢参与 |
| `prop-giftbox-closed.png` | 320×320 | 12,991 | S13 | `cu-bingo-gift-box` 闭合态 |
| `prop-giftbox-open.png` | 320×320 | 18,065 | S14 | `cu-bingo-gift-box` 开启态 / 摇一摇下片 |
| `prop-giftbox-lid.png` | 320×92 | 4,110 | S15 | `cu-bingo-gift-box` 盒盖 / 摇一摇上片（唯一非正方形，按槽位比例出图） |
| `prop-egg-intact.png` | 320×320 | 8,321 | S16 | `cu-bingo-hiteggs` 完好金蛋 |
| `prop-egg-broken.png` | 320×320 | 16,865 | S17 | `cu-bingo-hiteggs` 破裂金蛋 |
| `prop-hammer.png` | 320×320 | 12,841 | S18 | `cu-bingo-hiteggs` 锤子 |
| `prop-redpacket.png` | 320×320 | 4,666 | S19 | `cu-bingo-gift-rain` 下落红包单体（`rain-image`） |
| `prop-bowl.png` | 320×320 | 3,445 | S20 | `cu-bingo-guess-gift` 碗（`bowl-image`） |
| `prop-bean.png` | 320×320 | 3,597 | S21 | `cu-bingo-guess-gift` 奖品图（奖品数据 `image`） |
| `prop-claw-idle.png` | 320×320 | 3,034 | S22 | `cu-bingo-doll-machine` 爪子待机（`claw-image`） |
| `prop-claw-active.png` | 320×320 | 2,783 | S23 | `cu-bingo-doll-machine` 爪子抓取（`claw-active-image`） |
| `prop-pointer.png` | 320×320 | 4,347 | S24 | `cu-bingo-turntable` 指针（`pointer-image`） |

## 引用方式

宿主页面按项目根绝对路径传给组件的 image 类 prop：

```uts
const intactImage = '/uni_modules/colorui-bingo-x/static/prop-egg-intact.png'
```

`cu-bingo-gift-box`：`box-image` / `open-image` / `lid-image` 三个槽位分别对应 S13 / S14 / S15；`cu-bingo-hiteggs`：`intact-image` / `broken-image` / `hammer-image` 对应 S16 / S17 / S18；`cu-bingo-gift-rain` 的 `rain-image` 对应 S19；`cu-bingo-guess-gift` 的 `bowl-image` 对应 S20、奖品数据的 `image` 可用 S21；`cu-bingo-doll-machine` 的 `claw-image` / `claw-active-image` 对应 S22 / S23；`cu-bingo-turntable` 的 `pointer-image` 对应 S24；`cu-bingo-marquee`、`cu-bingo-luck-shake` 的奖品图走奖品数据的 `image` 字段与 `top-image` / `bottom-image`。

## 验收对照

- 透明边与三档背景（亮 / 棋盘 / 暗）对照图：`docs/04-测试与验收/实测记录/Bingo-2026-10-30/_shots/r25/contact.png`
- A–F 六套风格背景逐张对照图（E / F 深色重点看描边）：`docs/04-测试与验收/实测记录/Bingo-2026-10-30/_shots/r25/contact-styles.png`
- S19–S24 的透明棋盘 + A–F 六套背景对照图：`docs/04-测试与验收/实测记录/Bingo-2026-10-30/_shots/r36/contact-props.png`
- 演示页有图 / 无图两态截图与读数：见 `docs/04-测试与验收/实测记录/Bingo-2026-10-30/README.md` 的 R2-5 与 R3-6 段。
- 边缘残片修复前后对照（5 张，含残片窗口 3× 放大）：`docs/04-测试与验收/实测记录/Bingo-2026-10-30/_shots/r6169/`；读数 `_logs/r6169-edges-probe-before.json`、`_logs/r6169-edges-fix.json`、`_logs/r6169-edges-verify.json`。
- 盒盖重画：新旧并排（S13 / S14 / 旧盖 / 新盖，透明棋盘底）`docs/04-测试与验收/实测记录/Bingo-2026-10-30/_shots/r6120/lid-new-vs-old.png`；按 166×48 槽位 `aspectFit` 铺满对照（透明棋盘 + A–F 六套背景）`_shots/r6120/slot-aspectfit.png`；读数 `_logs/r6120-lid.json`。
