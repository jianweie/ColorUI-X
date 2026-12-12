# 商品筛选 限制

- 不请求接口：筛选数据全部由 `priceRanges` / `filterAttrs` / `goodsAttrs` 三个数组 prop 驱动，不发起任何请求。
- 不持久化：不写 storage、不缓存展开状态与选中项，重建即回到 props 初始态。
- 不本地改选中：点击只 emit，选中态真源是各组的 `selected` 数组，需宿主更新 props。
- 仅对 `options` 超过 `maxLine × 3` 的组显示展开 / 收起，展开状态只保存在组件内。
- 不提供局部容器模式：面板与遮罩为整屏 `fixed` 层，放在任意页面节点下都会覆盖全屏。
- 不处理价格自定义输入与地址选择弹窗，只 emit `selectedPrice` / `clickAddress` 由宿主接线。
