# 商品规格选择 限制

- 不请求接口：规格数据全部由 `goods` / `sku` prop 驱动，不发起任何请求。
- 不持久化：不写 storage、不缓存选中组合与数量，页面重建即回到 props 初始态。
- 不本地改选中：点击规格只 emit `selectSku`，选中态真源是 `groups[].values[].isSelected`。
- 仅按 `sku.uts` 的 `isSkuOptionEnabled` 判定可选性，不自行推断库存与组合规则。
- 不自动选中规格：未命中组合时价格显示区间，不默认选第一个 SKU。
- 不处理库存校验与下单动作：底部按钮只 emit `clickBtnOperate`，由宿主校验与跳转。
