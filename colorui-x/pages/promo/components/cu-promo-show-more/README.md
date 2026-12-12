# cu-promo-show-more 更多商品

列表底部的「更多 / 收起」入口：两种模式、加载中与没有更多两个只读态。箭头是字符 `›` / `‹`，不引图标组件。

## Props

| prop | 类型 | 默认 | 含义 / 约束 |
|---|---|---|---|
| `text` | String | `'查看更多'` | 文案（`noMore` 时被替换为「没有更多了」） |
| `mode` | String | `'more'` | `more` / `less`；未知值告警一次并按 `more` 处理 |
| `loading` | Boolean | `false` | 箭头位显示 `···`，不触发事件 |
| `noMore` | Boolean | `false` | 显示「没有更多了」且不画箭头，不触发事件 |

公共六条（`items` / `fieldMapping` / `customStyle` / `customClass` / `url` / `linkType`）按推进表 §3.2 声明；本件不读 `items` / `fieldMapping`。

## 事件

`action`：点击触发，载荷 `{ type: 'more' | 'less', item: {}, index: -1 }`；`loading` / `noMore` 时不上抛。

## 插槽

默认插槽：文案替换。
