# 下单商品预览 限制

- 商品行为自绘只读版：不 import `cu-shop-order-card` / `cu-shop-cart-item`，不承载改数量、勾选、删除等购物车能力。
- 折叠只截断展示行数，不改 `items`；展开态由组件内部维护，切换只发 `expand`（无载荷）。
- 件数与金额只展示：`totalCount` / `totalFen` 由宿主汇总后传入，组件不按行加减、不读购物车数据。
- `showMore` 只发 `clickMore`，跳转目标由宿主决定。
- 商品图缺失时渲染占位块，不发起图片兜底请求。
- 不请求接口、不持久化、不弹 toast。
