# ColorUI-Bingo-X 平台与行为限制

本文件只写 Bingo 自身的限制，来源是框架能力、组件实现与真机 / 编译门实测；通用 ColorUI-X 主题规则不在此重复。逐件完整注意事项见 `docs/01-交付与接入/bingo-api/<slug>.md` 末节。

## 平台

| 平台 | 结论 | 证据 |
|---|---|---|
| App-Android | 已验证 | 真机 HONOR PGT-AN10 / Android 16；`docs/04-测试与验收/实测记录/Bingo-2026-10-30/README.md` |
| H5（Chrome） | 已验证 | 同上；`_logs/compile-wave-bingo-h5-01.log` |
| 微信小程序 | 编译 0 ERROR，未真机验收 | `_logs/compile-wave-bingo-mp-weixin-01.log` |
| 支付宝小程序 | 编译 0 ERROR，未真机验收 | `_logs/compile-wave-bingo-alipay-01.log` |
| iOS | 未编译（Windows 无签名 / 真机） | `_logs/compile-wave-bingo-ios-01.log` |
| 鸿蒙 | 未验证 | 无读数 |

证据目录均指 `docs/04-测试与验收/实测记录/Bingo-2026-10-30/`。

## 样式与渲染

- **不使用 SVG、WebP、CSS `filter`、`gap`、CSS 动画与 `transition`**；动画一律由 JS ticker 驱动，时间基准 `Date.now()`（`utils/ticker.uts`、各组件 `<script setup>`）。
- **自定义属性不能嵌套 `var()`**：App-Android 不解析「自定义属性值里再写 `var()`」，所以六套风格在 `theme/bingo-theme.css` 里直接写字面色值，暗色由同名 `-dark` 类覆盖；这是 `store/style.uts` 在暗色时追加 `<风格>-dark` 的原因（`theme/bingo-theme.css:1-19`）。
- **内联背景图**：不支持 `background-image` 内联图片，需图片时走 `<image>` 节点（各组件模板；如 `components/cu-bingo-hiteggs/cu-bingo-hiteggs.uvue:33-37`）。
- **点击态**：统一用 `hover-class`，不依赖 `:active`（如 `components/cu-bingo-gift-box/cu-bingo-gift-box.uvue:2`）。
- **页面根节点必须挂主题类与风格类**，否则暗黑模式与风格 A–F 不生效（`store/style.uts:24-35`；`README.md`「主题引入」）。

## 行为

- **单实例单动画**：每件组件各自持有一条 16ms ticker；同一组件同时只跑一轮动画，`running` 期间重复点击被组件自身挡住，不排队、不叠加（`utils/ticker.uts:9-30`；各组件状态机）。
- **ticker 清理**：页面卸载时取消 ticker；页面隐藏不强停，由宿主决定是否调用 `reset()`（各组件 `onUnmounted` / `onBeforeUnmount`）。
- **带参方法返回 `boolean`**：`start(...)` 这类带参 expose 方法统一返回 `boolean`，不要改成 `void`——App 端带参方法经 `callKotlinFunction` 代理，`Unit` 返回会被反射成 `null` 再强转 `Unit` 抛 `NullPointerException`（台账 109；`docs/01-交付与接入/bingo-api/turntable.md` 注意事项）。被忽略时返回 `false`，不排队。
- **奖品元素**：统一按 `{ id, name, image, color }` 读取（`types.uts` 的 `BingoPrize`）；`image` 为空串时走 CSS 兜底，组件不因缺图空白。

## 逐件限制

### 砸金蛋 `cu-bingo-hiteggs`

证据：`docs/01-交付与接入/bingo-api/hiteggs.md`；`components/cu-bingo-hiteggs/cu-bingo-hiteggs.uvue:86`。

- 蛋数上限 12，超过部分不渲染；空奖池渲染 1 个占位蛋，可点但无奖品文字。
- `prize-index` 在 `[0, 列表长度)` 内时点任意蛋都落该项；越界按 `-1` 处理。
- 程序化 `start(index)` 越界或已破壳时回退到随机一枚未破的蛋；破壳态保持到 `reset()`。

### 神秘大礼盒 `cu-bingo-gift-box`

证据：`docs/01-交付与接入/bingo-api/gift-box.md`；`components/cu-bingo-gift-box/cu-bingo-gift-box.uvue:172-215`。

- `running` 与 `result` 期间再次点击不会重播，需要重开必须先 `reset()`；程序化 `start()` 被忽略时返回 `false`。
- `init-prize` 只在初始化与 `reset()` 时读取，运行中改 prop 不会即时切换露奖状态。
- 只有 `lid-image` 非空（独立盒盖图）时开盖才追加旋转；否则盒盖只位移。

### 摇骰子 `cu-bingo-shake-dice`

证据：`docs/01-交付与接入/bingo-api/shake-dice.md`；`components/cu-bingo-shake-dice/cu-bingo-shake-dice.uvue:210-236`。

- 点数排布固定 7 个点位，1–6 点按标准骰面显示；点位与配色都是 CSS，不依赖图片。
- 抖动为 `translate + rotate(±8deg)`，每颗相位差 120ms；`duration` 到点即定格，`end.faces` / `result-list` 与画面逐颗一致。
- 运行中再次点击不重播；定格后可再次点击开始新一轮，回初始态用 `reset()`。

### 大转盘 `cu-bingo-turntable`

证据：`docs/01-交付与接入/bingo-api/turntable.md`；`components/cu-bingo-turntable/cu-bingo-turntable.uvue:213-386`。

- 扇区画在 canvas，canvas 读不到 CSS 变量，扇区颜色**只来自 `sector-colors`**；暗黑模式下扇区颜色不变（已知限制），底盘与中心文字跟随主题。
- canvas 按 `uni.getSystemInfoSync().pixelRatio` 执行 `ctx.scale(dpr, dpr)`，全程使用 CSS 坐标；文字标签用绝对定位 `<text>` 随转盘旋转，不画在 canvas 上。
- 375px 宽下 `size=300px` 不溢出；改 `size` 时同步调 `font-size`，扇区与文字才能一起缩放。

### 九宫格 `cu-bingo-square-nine`

证据：`docs/01-交付与接入/bingo-api/square-nine.md`；`components/cu-bingo-square-nine/cu-bingo-square-nine.uvue:296-360`。

- 宽高由 `card-width` / `card-height` 决定：整体 = 3 列卡宽 + 2 个 12px 间距；375px 宽下默认 80px 卡不溢出。
- `card-image` 同时用作卡背；`prize-list[i].image` 只用于翻开后的正面。
- 组件只在自己卸载时清定时器；页面被入栈 / 切走时不会卸载，宿主需在 `onHide` 调 `reset()`。
- `start` 插槽只替换按钮内容，不接受作用域参数。

### 刮刮卡 `cu-bingo-scratch-card`

证据：`docs/01-交付与接入/bingo-api/scratch-card.md`；`components/cu-bingo-scratch-card/cu-bingo-scratch-card.uvue:119-392`。

- 比例判定不调用 `getImageData`：用网格法统计擦除面积，跨端可复现。
- 内容层在 canvas 之下，`content` 使用 `<rich-text>` 受支持标签（`b` / `i` / `u` / `span` / `br`），不承诺任意 HTML。
- App-Android 的 `rich-text` 在居中 flex 容器里不给宽度会量成 0 宽；组件已内建 `width: 100%`，调用方无需处理。App 端文字居中需写在节点上。
- 涂层由 canvas 绘制，暗黑模式下涂层颜色不跟随主题；奖项层背景与边框跟随主题变量。
- 375px 宽下 `width=300px` 不溢出；改 `width` / `height` 时 canvas 缓冲、网格与坐标测量同步重算。

### 跑马灯抽奖 `cu-bingo-marquee`

证据：`docs/01-交付与接入/bingo-api/marquee.md`；`components/cu-bingo-marquee/cu-bingo-marquee.uvue:203-240`。

- 8 格按 3×3 网格摆放（中心为按钮），375px 宽下三列不溢出。
- 运行中点击中心按钮不重启动画，也不发事件；程序化 `start()` 被忽略时返回 `false`。
- `start` 插槽只替换按钮内容，不接受作用域参数。

### 滚动抽签 `cu-bingo-lotto-roll`

证据：`docs/01-交付与接入/bingo-api/lotto-roll.md`；`components/cu-bingo-lotto-roll/cu-bingo-lotto-roll.uvue:297-350`。

- 1–5 列；`end.prizes` 是逐列深拷贝，消费方直接序列化不会因同一对象多列引用出现 `null`。
- 动画以原始值时钟 `clock`（ms）作为唯一逐帧依赖；不要退回「每帧写数组 ref」的写法，App（VDOM）端第二轮起不会重绘 strip。
- `item-height` / `reel-width` 只支持 px 数值串；非数值或 ≤0 时分别回退 60 / 80。
- 5 列 64–80px 在 375 / 430 宽下不横向溢出；更窄容器需自行缩小 `reel-width`。

### 抓娃娃机 `cu-bingo-doll-machine`

证据：`docs/01-交付与接入/bingo-api/doll-machine.md`；`components/cu-bingo-doll-machine/cu-bingo-doll-machine.uvue:335-385`。

- 2D 正视布局，不做 3D / 透视投影；奖品大小与落点不随机身尺寸做透视缩放。
- 爪子与奖品为纯 CSS / `<image>` 渲染，不依赖 canvas，无 dpr 处理。
- 375px 宽下 `machine-width=300px` 不溢出；改尺寸时列宽、奖品区与出货口同步重算，`prize-size` 需同步调整。

### 红包雨 `cu-bingo-gift-rain`

证据：`docs/01-交付与接入/bingo-api/gift-rain.md`；`components/cu-bingo-gift-rain/cu-bingo-gift-rain.uvue:183-230`。

- `frame-interval` 在组件挂载时读取，运行中改动不会重建 ticker；需要降帧率请重新挂载或改默认值。
- `start()` 运行中返回 `false` 且不重复发 `start`；`game-over` 之后可以再次 `start()` 开始新一轮。
- `reset()` 不发 `game-over`，适合切档 / 切图前清场。
- 红包使用绝对定位 + 逐帧改 `top`；`rain-image` 只换内容，不改命中与计分逻辑，图片本身不随暗黑变色。

### 摇一摇 `cu-bingo-luck-shake`

证据：`docs/01-交付与接入/bingo-api/luck-shake.md` 注意事项；`components/cu-bingo-luck-shake/cu-bingo-luck-shake.uvue:248-272`。

- 组件不接加速度计、不调用系统震动；真实摇动由宿主接传感器后调 `shake()` 驱动。
- 计数阶段每次 `shake()` 只累加 1 次，抖动不叠加；`hit.index` 是累计次数，不是奖品下标。
- `revealing` / `result` 阶段摇动一律忽略，下一轮必须先 `reset()`；页面 `onHide` 建议主动 `reset()`。
- 空 `prize-list` 时点击与 `shake()` 都不推进状态。

### 猜盲盒 `cu-bingo-guess-gift`

证据：`docs/01-交付与接入/bingo-api/guess-gift.md`；`components/cu-bingo-guess-gift/cu-bingo-guess-gift.uvue:395-460`。

- 12 件里唯一不用 `prize-list` 的组件：只有 1 个隐藏奖品，`prize` 传单个对象；`prize-index` 表示奖品初始在哪个碗，不是奖品下标。
- `prize` 在 App 端以空对象为默认值：模板里必须 `v == null` 兜底，不要在宿主侧传 `null`。
- 碗数 5 时默认 `80px` 宽会超出 375 宽页面：按 `bowl-width × N + bowl-gap × (N-1) ≤ 容器宽` 自行收窄（演示页 5 碗用 `56px` / `12px`）。
- 换位动画只写原始值 ref；`slots` 交换时整体重新赋值数组，App（VDOM）端才能重绘。无插槽。

## 已知编译告警

- H5 构建时，页面 `import type { CuBingoXxxComponentPublicInstance }` 会报 `has no exported member` 警告。这是 uni-app x 的 H5 类型导出限制，本仓 `pages/probe/bingo-method.uvue` 同型写法已验证可用；App 端无此告警。
- 总仓 App 编译当前被历史 probe CSS 错误与并行模块错误阻断，Bingo 的 App 编译证据取自已导入的 `single-fixture/app`；主工程日志见 `docs/04-测试与验收/实测记录/Bingo-2026-10-30/_logs/compile-wave-bingo-app-main-01.log`。

## 素材与体积

- 奖品图 256×256、道具图 320×320；PNG、单张 ≤40KB；24 张合计 322.8KB（总包上限 900KB）。
- 审计读数：`docs/04-测试与验收/实测记录/Bingo-2026-10-30/_logs/asset-audit.txt`（24 张、违规 0）。
