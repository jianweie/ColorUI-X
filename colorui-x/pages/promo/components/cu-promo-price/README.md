# cu-promo-price 价格

独立价格出口：整数 / 小数 / 千分位 / 划线价。商品族内部按同一套 `theme/promo-price.scss` 自绘，不嵌本组件。

## Props

| prop | 类型 | 默认 | 含义 / 约束 |
|---|---|---|---|
| `value` | Number | `0` | 现价；负数按 0 处理 |
| `symbol` | String | `'¥'` | 货币符号；空串不渲染 |
| `decimals` | Number | `-1` | `-1` 自动（整数 0 位、非整数 2 位）；0 / 1 / 2 固定 |
| `thousands` | Boolean | `false` | 整数段千分位 |
| `linePrice` | Number | `0` | 划线价；`<= 0` 不渲染 |
| `size` | String | `'normal'` | `small` / `normal` / `large` |
| `color` | String | `''` | 空串走 token；非空只作用于数字与符号 |
| `bold` | Boolean | `false` | 加粗 |

公共六条（`items` / `fieldMapping` / `customStyle` / `customClass` / `url` / `linkType`）按推进表 §3.2 声明；本件不读 `items` / `fieldMapping`。

## 事件与插槽

- 无事件。
- 默认插槽：整块替换。不提供具名插槽。
