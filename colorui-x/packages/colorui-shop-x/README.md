# ColorUI Shop X

## 是什么

ColorUI-X 的电商生态全景业务组件库：90 件 `cu-shop-*` 组件，覆盖商品、订单、售后、物流、评价、会员、发票、客服等电商全环节。全部组件使用 uni-app x（`.uvue` / `.uts`），业务数据按 42 个实体字典传入，组件运行时以 `UTSJSONObject` 读取。

## 装哪两个包

1. `colorui-x`：基础 UI 组件库，提供按钮、弹层、输入、图片、列表等底座，必须先装。
2. `colorui-shop-x`：本库，依赖 `colorui-x`（`uni_modules.dependencies` 已声明），不复制基础组件。

把两个目录放进宿主项目的 `uni_modules/` 即可，无需额外构建步骤。

> **小程序端硬性要求**：宿主 `manifest.json` 的 `mp-weixin.optimization.subPackages` 必须设为 `true`，否则业务库组件会编进主包、撞 2 MB 上限。步骤与版本兼容见仓库 `docs/01-交付与接入/组件库接入说明.md`。

## 单件与全量的二选一

- 只装 1–2 件：使用对应的单件包 `cu-shop-<name>`。
- 装 3 件以上：使用全量包 `colorui-shop-x`。
- **同一组件不要既装 `colorui-shop-x` 又装 `cu-shop-<name>`**，否则 easycom 会扫到同名标签。

## 30 秒上手

```vue
<template>
	<cu-shop-config-provider locale="zh-Hans" currency-symbol="¥">
		<view>商城页面内容</view>
	</cu-shop-config-provider>
</template>
```

`cu-shop-config-provider` 负责注入语言、货币符号、日期格式与默认图，包住页面根节点即可；其余 `cu-shop-*` 组件通过 easycom 直接使用。

参考站仅作 API 与交互规格参照，未复制其源码。
