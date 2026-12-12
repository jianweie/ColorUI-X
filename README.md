# ColorUI-X

ColorUI 视觉风格与组件语义，用 **uni-app x**（`.uvue` / `uts`）重写的 UI 组件库。纯前端、无后端、无数据库依赖。

- 官网：https://www.colorui.cn
- 仓库：https://gitee.com/jianweie/ColorUI-X
- 版本：`0.2.2`（MIT）

## 特性

- **91 个组件**：覆盖布局、导航、表单、数据展示、操作反馈等常见界面能力，全部为 `.uvue` 组件。
- **296 枚自建图标**：内置图标字体，按 `name` 查码点，按需生成，包体可控。
- **纯 uni-app x**：面向 `.uvue` + `uts`，蒸汽模式（vapor）下编译验证。
- **主题分层**：结构、布局、色彩、图标、动画按层装载，层叠优先级明确，便于定制。
- **结构自检**：内置结构校验、图标门禁、包体审计等脚本，交付前可自证。

## 安装

1. 把 `colorui-x/uni_modules/colorui-x/` 整目录复制到你 uni-app x 项目的 `uni_modules/` 下。
2. 在 `App.uvue` 里按顺序装载全局样式（顺序即层叠优先级）：

```html
<style lang="scss">
	@import './uni_modules/colorui-x/theme/base.css';
	@import './uni_modules/colorui-x/theme/layout.css';
	@import './uni_modules/colorui-x/theme/color.scss';
</style>
```

3. `pages.json` 不需要写 `easycom.custom` 正则，默认 `autoscan` 会解析 `uni_modules/<插件>/components/<cu-xxx>/<cu-xxx>.uvue`。

## 快速开始

```html
<template>
	<view>
		<cu-button type="primary">按钮</cu-button>
		<cu-icon name="cuIcon-right"></cu-icon>
	</view>
</template>
```

组件统一用 `cu-` 前缀，图标用 `cuIcon-` 前缀的名称。完整用法见工作区 `docs/01-交付与接入/` 下的组件文档。

## 组件清单

共 91 件（按用途分组，同名带 `-group`/`-item` 的为配套容器与子项）：

- **布局与基础**：`cu-text` `cu-icon` `cu-line` `cu-gap` `cu-divider` `cu-sticky` `cu-transition` `cu-overlay` `cu-capsule` `cu-custom`
- **导航与容器**：`cu-navbar` `cu-tabbar` `cu-tabbar-item` `cu-tabs` `cu-tabs-item` `cu-cell` `cu-cell-group` `cu-list` `cu-list-item` `cu-card` `cu-grid` `cu-grid-item` `cu-index-list` `cu-index-anchor` `cu-index-item` `cu-swiper` `cu-swiper-indicator` `cu-swipe-action` `cu-swipe-action-item` `cu-collapse` `cu-collapse-item` `cu-steps` `cu-steps-item` `cu-timeline` `cu-timeline-item` `cu-scroll-list` `cu-dropdown` `cu-dropdown-item` `cu-subsection` `cu-toolbar`
- **表单**：`cu-input` `cu-textarea` `cu-checkbox` `cu-checkbox-group` `cu-radio` `cu-radio-group` `cu-switch` `cu-picker` `cu-datetime-picker` `cu-number-box` `cu-number-keyboard` `cu-slider` `cu-rate` `cu-form` `cu-form-item` `cu-code-input` `cu-cascader` `cu-search` `cu-upload` `cu-album` `cu-image` `cu-avatar` `cu-avatar-group`
- **数据展示**：`cu-calendar` `cu-count-down` `cu-count-to` `cu-progress` `cu-badge` `cu-tag` `cu-link` `cu-read-more` `cu-parse` `cu-code` `cu-skeleton` `cu-empty` `cu-chat`
- **操作反馈**：`cu-button` `cu-modal` `cu-popup` `cu-action-sheet` `cu-toast` `cu-notify` `cu-notice-bar` `cu-row-notice` `cu-column-notice` `cu-loading-icon` `cu-loading-page` `cu-no-network` `cu-back-top` `cu-alert` `cu-tooltip`

## 业务源码

电商、抽奖、促销三个业务方向不单独发包，源码在本仓演示工程里，按需拷到自己工程使用：

- `colorui-x/pages/shop/`、`colorui-x/pages/shop-order/`：电商与订单售后页面，拆成两个分包以满足小程序体积上限。
- `colorui-x/pages/bingo/`：抽奖类页面与组件。
- `colorui-x/pages/promo/`：促销类页面与组件。

每个业务的 `components/`、`theme/`、`utils/`、`store/`、`locale/`、`examples/` 与页面同目录，整目录拷走即可，页面内就近引用。演示图片统一用网络地址，无本地图片资产。

## 环境

| 项 | 要求 |
|---|---|
| HBuilderX | 实测 5.33；`engines` 下限 `>=5.26` |
| uni-app x | 项目类型必须是 `uni-app-x`（`.uvue` + `uts`），普通 uni-app 项目无法使用 |
| 平台 | Android 完成编译与真机验收；微信手机真机、本地网页已验；iOS 未实测 |

## 目录结构

```
colorui-x/        uni-app x 工程与 uni_modules（组件源码）
tests/            结构校验用例（node --test）
package.json      本仓校验脚本入口
```

品牌图形与图标的源稿不在本仓，见工作区 `docs/05-运维与发布/brand-source/`（不随本仓 git 与 npm 包发布）。

## 许可证

MIT。图标字体的第三方声明见 `THIRD-PARTY-NOTICES.md`。详细组件清单、逐件验收状态、已知限制与迁移对照表，见工作区 `docs/` 目录（本仓库只放代码）。
