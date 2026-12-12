# ColorUI-X

[简体中文](README.md) · [English](README.en.md)

ColorUI 视觉风格与组件语义，用 **uni-app x**（`.uvue` / `uts`）重写的 UI 组件库。纯前端、无后端、无数据库依赖。

- 官网：https://www.colorui.cn
- 源码仓库：[GitHub 主仓库](https://github.com/jianweie/ColorUI-X) · [Gitee 备用入口](https://gitee.com/jianweie/ColorUI-X)
- 版本：`0.2.2`（MIT）
- [npm 官方仓库](https://registry.npmjs.org/colorui-x/0.2.2)

## 特性

- **91 个组件**：覆盖布局、导航、表单、数据展示、操作反馈等常见界面能力，全部为 `.uvue` 组件。
- **296 枚自建图标**：内置图标字体，按 `name` 查码点，按需生成，包体可控。
- **纯 uni-app x**：面向 `.uvue` + `uts`，蒸汽模式（vapor）下编译验证。
- **主题分层**：结构、布局、色彩、图标、动画按层装载，层叠优先级明确，便于定制。
- **结构自检**：内置结构校验、图标门禁、包体审计等脚本，交付前可自证。

## 安装

### 通过 npm 安装

在 uni-app x 项目根目录运行。需要 Node.js 和 npm（包管理工具）。

```bash
npm install colorui-x@0.2.2 --registry=https://registry.npmjs.org/
node -e "const fs = require('node:fs'); const target = 'uni_modules/colorui-x'; if (fs.existsSync(target)) throw new Error('uni_modules/colorui-x already exists'); fs.cpSync('node_modules/colorui-x', target, { recursive: true })"
```

npm 把包下载到 `node_modules/colorui-x/`。复制后，HBuilderX 从 `uni_modules/colorui-x/` 加载组件。若目标目录已存在，复制命令会停止。升级前请先备份旧目录，再移出项目并重新复制。

### 从源码安装

从 GitHub 下载并解压 [v0.2.2 源码 ZIP](https://github.com/jianweie/ColorUI-X/archive/refs/tags/v0.2.2.zip)，把 `colorui-x/uni_modules/colorui-x/` 整目录复制到你的 uni-app x 项目 `uni_modules/` 下。

### 加载全局样式

在项目根目录的 `App.uvue` 里按顺序加载样式：

```html
<style lang="scss">
	@import './uni_modules/colorui-x/theme/base.css';
	@import './uni_modules/colorui-x/theme/layout.css';
	@import './uni_modules/colorui-x/theme/color.scss';
	@import './uni_modules/colorui-x/theme/theme.css';
	@import './uni_modules/colorui-x/theme/icon.css';
</style>
```

`pages.json` 中的 `easycom`（组件自动引入）默认会扫描 `uni_modules/<插件>/components/<cu-xxx>/<cu-xxx>.uvue`。如果项目关闭了 `autoscan`，请先启用它。

## 快速开始

```html
<template>
	<view>
		<cu-button type="primary">按钮</cu-button>
		<cu-icon name="cuIcon-right"></cu-icon>
	</view>
</template>
```

组件统一用 `cu-` 前缀，图标用 `cuIcon-` 前缀的名称。用法和限制见[组件包说明](colorui-x/uni_modules/colorui-x/README.md)。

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

[MIT 许可证](colorui-x/uni_modules/colorui-x/LICENSE)。图标字体的许可与来源见[第三方声明](colorui-x/uni_modules/colorui-x/THIRD-PARTY-NOTICES.md)，其他已知限制见[组件限制说明](colorui-x/uni_modules/colorui-x/LIMITS.md)。
