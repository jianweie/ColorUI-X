# 配送时段 限制

- `activeKey` 为时段 id，默认空串；组件不改写 `activeKey`，选中态只能由宿主回传。
- 日期分组按 `data` 顺序全量渲染，不过滤禁用日期与过期时段。
- 父日期 `isDisabled=true` 时其下全部时段置灰；`isAvailable=false` 的时段不带原因时回落「已约满」。
- 跨天时段按一个 slot 渲染，不做跨天拆分或二次分组。
- 加价只显示 `feeFen`，不含运费计算。
- 不请求接口、不持久化、不弹 toast。
