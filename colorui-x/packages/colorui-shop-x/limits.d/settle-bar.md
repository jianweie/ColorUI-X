# 结算栏 限制

- 金额只展示不重算：`totalFen` 由宿主从已选行汇总后传入，组件不做加减、不读购物车数据。
- 参考实现的 6 个 `customXxx` 插槽改具名插槽：`customSelectAll` → `prefix`、`customWarning` → `tip`、`customTotal` → `total`、`customTotalPrice` → `extra`、`customTotalExtra` → `footer`、`customButton` → `button`。
- 件数后缀走 `cuShopTf('shop.settleBar.count')`；`noCount=true`，或 `showZero=false` 且 `settleCount<=0` 时不拼后缀。
- `disabled` / `loading` 只拦兜底按钮：替换成 `button` 插槽时，拦截逻辑由宿主负责；`loading=true` 时按钮文案切「结算中…」。
- 全选是受控的：兜底 `cu-checkbox` 只把新值经 `selectAll` 抛出，组件不自行翻转 `isCheckedAll`。
- 栏体 `position: fixed`，不占文档流；`placeholder=true` 补 120rpx 等高占位，安全区同时作用于栏体与占位块。
- 同一页面只挂一个吸底件；不请求接口、不持久化、不弹 toast。
