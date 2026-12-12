# 商品分类 限制

- 不请求接口：分类数据全部由 `category` prop 驱动，不发起任何请求。
- 不持久化：不写 storage、不缓存选中项，页面重建即回到默认第一项。
- 不支持整页滚动时左栏吸顶：固定左栏 + 右栏独立 `scroll-view`。
- 仅左栏同时下发 `scroll-into-view` 与 `scroll-top`；App 端 `scroll-into-view` 不产生滚动，由 `scroll-top` 兜底。
- 不自动选中三级分类：三级格点击只 emit `panelThirdClick`，跳转由宿主接线。
