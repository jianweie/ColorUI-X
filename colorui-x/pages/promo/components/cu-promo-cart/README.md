# cu-promo-cart 购物车样式

购物车两种形态：底部结算条（`bar`）与圆形购物车按钮（`icon`）。总额按 `theme/promo-price.scss` 的类名结构自绘，不嵌兄弟组件；购物篮用节点自绘，不引图标组件。

## Props

| prop | 类型 | 默认 | 含义 / 约束 |
|---|---|---|---|
| `count` | Number | `0` | 0 不显示徽标；1–99 显示数字；≥100 显示 `99+` |
| `total` | Number | `0` | 合计金额；`<= 0` 时合计区整块不渲染 |
| `type` | String | `'bar'` | `bar` / `icon`；未知值告警一次并按 `bar` 处理 |
| `color` | String | `''` | 空串走 token；非空作用于按钮或圆钮底色 |

公共六条（`items` / `fieldMapping` / `customStyle` / `customClass` / `url` / `linkType`）按推进表 §3.2 声明；本件不读 `items` / `fieldMapping`。

## 事件

`click`：点击触发，载荷 `{ item: {}, index: -1 }`。

## 插槽

默认插槽：整块替换（两种形态都被替换）。

## 说明

- 不做飞入购物车动画（二期），本件无 `@keyframes` / `animation-*`。
- `bar` 形态左侧文案固定为「合计」，结算按钮文案固定为「去结算」；需要换文案走默认插槽。
