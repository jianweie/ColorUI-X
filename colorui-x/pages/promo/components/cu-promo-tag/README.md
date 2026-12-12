# cu-promo-tag 标签

大促标签皮肤出口：6 档配色 + 描边 / 缩小两个修饰符。商品族内部的标签位按同一套 `theme/promo-tag.scss` 自绘，不嵌本组件。

## Props

| prop | 类型 | 默认 | 含义 / 约束 |
|---|---|---|---|
| `type` | String | `'red'` | `red` / `line` / `gradient` / `light` / `pink` / `gray`；未知值告警一次并按 `red` 渲染 |
| `text` | String | `''` | 文案；空串只渲染默认插槽 |
| `plain` | Boolean | `false` | 透明底 + 1rpx 描边 |
| `size` | String | `'normal'` | `small` / `normal` |

公共六条（`items` / `fieldMapping` / `customStyle` / `customClass` / `url` / `linkType`）按推进表 §3.2 声明；本件不读 `items` / `fieldMapping`。

## 事件与插槽

- 无事件。
- 默认插槽：文案替换（整块替换内容，根节点与皮肤类不变）。
