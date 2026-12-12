# ColorUI-Bingo-X

Bingo 营销组件库：12 件抽奖 / 营销组件，基于 ColorUI-X（uni-app x）。组件前缀统一为 `cu-bingo-`，目录形如 `components/cu-bingo-xxx/cu-bingo-xxx.uvue`；easycom 自动扫描后可直接在页面里使用，无需 import。

- 版本：`0.1.0`
- 许可：MIT（见 `LICENSE`）
- 已验平台：App-Android、H5（Chrome）；微信小程序 / 支付宝小程序只跑过编译门、未做真机验收；iOS 未编译；鸿蒙未验证

## 组件清单

| 组件 | 名称 | 一句话 |
|---|---|---|
| `cu-bingo-hiteggs` | 砸金蛋 | 点蛋落锤，破壳露奖 |
| `cu-bingo-gift-box` | 神秘大礼盒 | 盒盖位移、奖品淡入 |
| `cu-bingo-shake-dice` | 摇骰子 | N 颗骰子抖动后定格点数 |
| `cu-bingo-turntable` | 大转盘 | canvas 扇区按奖品数均分，缓出停针 |
| `cu-bingo-square-nine` | 九宫格 | 3×3 卡牌逐个高亮后翻牌 |
| `cu-bingo-scratch-card` | 刮刮卡 | canvas 涂层按网格擦除，露出奖项 |
| `cu-bingo-marquee` | 跑马灯抽奖 | 8 格环形跑灯，停在中奖格 |
| `cu-bingo-lotto-roll` | 滚动抽签 | 多列滚轴逐列减速停位 |
| `cu-bingo-doll-machine` | 抓娃娃机 | 爪子下探、抓取、回出货口 |
| `cu-bingo-gift-rain` | 红包雨 | 限时落红包，点击计分 |
| `cu-bingo-luck-shake` | 摇一摇 | 累计次数后上下分离露奖 |
| `cu-bingo-guess-gift` | 猜盲盒 | 多碗换位后猜奖品所在 |

全部 12 件已实现并接入演示页；逐件 API 见 `docs/01-交付与接入/bingo-api/<slug>.md`。

## 安装

### 全量安装

1. 把 `uni_modules/colorui-x` 与 `uni_modules/colorui-bingo-x` 一并放入宿主工程的 `uni_modules/` 目录。
2. 保持 `pages.json` 的 `easycom` 为默认 `autoscan: true`（uni-app x 默认值，无需额外配置）。
3. 页面里直接写 `<cu-bingo-turntable />` 即可，无需 import。

### 单件安装

运行 `npm run bingo:dist` 生成 `dist/uni_modules/cu-bingo-*`，每个单件包 = 一件组件 + 共享代码副本（`types.uts` / `utils/` / `store/` / `theme/` / 本件引用的 `static/`）。

1. 先安装完整 `colorui-x`；单件包只声明依赖，不复制 `colorui-x`。
2. 把目标单件包放进宿主工程的 `uni_modules/`。
3. **全量包与单件包二选一**：同一组件不要同时安装 `colorui-bingo-x` 与 `cu-bingo-xxx`，否则 easycom 会扫到同名标签。

`npm run bingo:single` 校验单件包的素材引用、共享代码与文档是否齐全。

> **小程序端硬性要求**：宿主 `manifest.json` 的 `mp-weixin.optimization.subPackages` 必须设为 `true`，否则业务库组件会编进主包、撞 2 MB 上限。步骤与版本兼容见仓库 `docs/01-交付与接入/组件库接入说明.md`。

## 主题引入

在 `App.uvue` 的样式块里引入一次主题文件（与 ColorUI-X 的主题文件并列）：

```css
@import './uni_modules/colorui-x/theme/base.css';
@import './uni_modules/colorui-x/theme/layout.css';
@import './uni_modules/colorui-x/theme/color.scss';
@import './uni_modules/colorui-x/theme/theme.css';
@import './uni_modules/colorui-bingo-x/theme/bingo-theme.css';
```

页面根节点必须同时挂主题类与风格类，暗黑模式与风格 A–F 才会生效：

```uts
import { cuThemeRootClass } from '@/uni_modules/colorui-x/store/theme.uts'
import { cuBingoStyleRootClass } from '@/uni_modules/colorui-bingo-x/store/style.uts'

const themeClass = computed((): string => cuThemeRootClass())
const styleClass = computed((): string => cuBingoStyleRootClass())
```

```html
<view :class="'cu-page ' + themeClass + ' ' + styleClass">
	<cu-bingo-hiteggs :prize-list="prizeList" @end="onEnd"></cu-bingo-hiteggs>
</view>
```

组件只消费 `--cu-bingo-*` 语义变量，每处引用都带亮色兜底；未挂风格类时按 A 的取值显示。

## 六套风格

风格值是页面根节点的 `cu-bingo-style-a` ～ `cu-bingo-style-f`，由 `setBingoStyle(name)` 切换；暗黑时 `cuBingoStyleRootClass()` 自动追加 `<风格>-dark`。

| 风格 | 名称 |
|---|---|
| `a` | 现代扁平节庆（默认） |
| `b` | 轻拟物软 3D |
| `c` | 线性极简 |
| `d` | 国潮新中式 |
| `e` | 霓虹赛博 |
| `f` | 黑金奢华 |

## 快速上手

```html
<template>
	<view :class="'cu-page ' + themeClass + ' ' + styleClass">
		<cu-bingo-turntable
			:prize-list="prizeList"
			:prize-index="prizeIndex"
			:turns-number="5"
			:duration="5000"
			size="300px"
			hub-text="开始"
			@end="onEnd"
		></cu-bingo-turntable>
	</view>
</template>

<script setup lang="uts">
	import { cuThemeRootClass } from '@/uni_modules/colorui-x/store/theme.uts'
	import { cuBingoStyleRootClass } from '@/uni_modules/colorui-bingo-x/store/style.uts'

	const themeClass = computed((): string => cuThemeRootClass())
	const styleClass = computed((): string => cuBingoStyleRootClass())

	const prizeList: UTSJSONObject[] = [
		{ id: 'p0', name: '一等奖', image: '', color: '#e54d42' },
		{ id: 'p1', name: '二等奖', image: '', color: '#f37b1d' }
	]
	const prizeIndex = ref(-1)

	function onEnd(payload: UTSJSONObject): void {
		const index = payload.getNumber('index')
		const prize = payload.get('prize')
	}
</script>
```

## 平台支持

| 平台 | 状态 |
|---|---|
| App-Android | 已验证（真机 HONOR PGT-AN10 / Android 16） |
| H5（Chrome） | 已验证 |
| 微信小程序 | 编译 0 ERROR；未做真机验收 |
| 支付宝小程序 | 编译 0 ERROR；未做真机验收 |
| iOS | 未编译（Windows 无签名 / 真机）；未验收 |
| 鸿蒙 | 未验证 |

各件的已知限制、尺寸约束与平台差异见 `LIMITS.md`；逐件注意事项见 `docs/01-交付与接入/bingo-api/<slug>.md` 末节。

## 素材

`static/` 内置 12 张奖品图（256×256）与 12 张道具图（320×320），单张 ≤40KB、总计 322.8KB；PNG 尺寸与体积审计见 `docs/04-测试与验收/实测记录/Bingo-2026-10-30/_logs/asset-audit.txt`。奖品元素字段为 `{ id, name, image, color }`；`image` 为空串时组件走 CSS 兜底。

## 文档索引

- Props / Events / Methods / Slots 汇总：`PROPS.md`
- 平台与行为限制：`LIMITS.md`
- 版本记录：`changelog.md`
- 单件 API 文档：仓库根 `docs/01-交付与接入/bingo-api/`（含 `_types.md`）
- 数据与接口规范：仓库根 `docs/01-交付与接入/Bingo-数据与接口规范.md`
- 示例数据、JSON Schema 与 OpenAPI：`examples/`
- 类型定义：`types.uts`
