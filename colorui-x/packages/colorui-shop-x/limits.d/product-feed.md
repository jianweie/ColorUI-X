# 商品 Feed 流 限制

- 不请求接口：列表数据全部由 `data` prop 驱动，不发起任何请求。
- 不持久化：不写 storage、不缓存滚动位置与分页状态，重建即回到初始态。
- 不接管分页：`loadMore` / `refresh` 只 emit，追加数据与关闭 `loading` 由宿主完成。
- `initProductNum` 只做渲染层裁剪：`>0` 时只渲染 `data` 前 N 条，`<=0` 视为不限；不修改 `data` 本身，也不改变 `hasMore` / `loadMore` 的分页口径。
- 仅双列与单列两种版式，`col` 传其他数值按双列处理。
- 不重试失败图片：封面加载失败后换成 `errorImg`，同一条不再重复请求。
