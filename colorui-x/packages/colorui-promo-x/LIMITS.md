# ColorUI-Promo-X 平台与行为限制

本模块面向 uni-app x（`.uvue` / `.uts`），以下限制来自框架能力与真机实测，不是本模块的取舍项。编号与 `docs/01-交付与接入/限制说明.md` 一致。

## 限制条目

| 编号 | 限制 | 对本库的影响 | 绕法 |
|---|---|---|---|
| 6 | `radial-gradient` 不可用，只有 `linear-gradient` 与 `none` | 所有渐变底只写 `linear-gradient`，不做径向光晕 | 纯色分层或 `linear-gradient` 叠加 |
| 7 | 渐变的角度槽不接受 `deg` | `.bg-gradual-*` 一类写法在本库不出现，角度一律写关键字 | `linear-gradient(to top right, …)` |
| 13 | CSS 动画不可用（`@keyframes` / `animation-*` 全拒） | 弹幕、倒计时等不能走 CSS 动画 | `setInterval` 驱动 `transform`（`cu-promo-barrage` 即此实现）；倒计时改文本 |
| 14 | `gap` 不可用 | 全部列表 / 栅格 / 卡片间距改用 `margin` 表达 | 子项 `margin-left` / `margin-right`（组件内已内置） |
| 15 | `background-position` / `background-repeat` / `background-size` 及内联 `background-image` 不可用 | 卡面图、直播封面、商品图一律走 `<image>` / `<cu-image>`，不用背景图 | 图片节点叠层，文案另起节点 |
| 17 | 图标系统当前不可用（`cu-icon` 不属可用组件，字形依赖的字体资产授权未清） | 组件内不使用 `cu-icon` 字形；需要图标的位置只留字符或自绘节点 | `<text>` 写字符（`›` / `▾` / `✓`），或宿主插自己的图标节点 |
| 19 | `position: sticky` 在 App-uvue 不生效 | 锚点导航不能靠 sticky 吸顶 | `position: fixed` + 占位盒 + 宿主滚动量监听（`cu-promo-anchor-nav` 已按此实现） |

## 本轮新增限制

无。

## 平台与行为

- **目标平台**：App-Android、H5、微信小程序（三端）；iOS、支付宝小程序、鸿蒙本轮不做验收。
- **样式能力**：不使用伪元素、`float` / `calc` / `vw` / `vh` / `em` / `rem`、关系选择器、`:active`；点击态走 `hover-class`。
- **主题跟随**：颜色只走 `var(--cu-*, 兜底)`，暗色沿用宿主页面的 `cu-theme-dark` 类，模块不另设主题类。
- **行为**：组件不发起网络请求、不做埋点；`click` / `action` / `change` 事件只回传载荷，跳转与埋点由宿主处理。
- **定时器**：弹幕与倒计时在 `onHide` / `onUnload` / 组件卸载三处清理。

## 已知未核实项

- 微信小程序分包与包体读数、支付宝小程序编译状态：见 `docs/04-测试与验收/实测记录/Promo-2026-10-30/` 对应条目。
