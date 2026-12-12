# 商品参数 限制

- 不请求接口、不持久化：参数分组全部由 `groups` prop 驱动。
- 折叠按全局行数计算（跨分组累计），超过 `maxVisible` 才出现「展开全部 / 收起」；`maxVisible <= 0` 或 `expandable=false` 时不折叠，保证数据不会永久不可见。
- `copy` 只对 `isCopyable=true` 的行长按生效；组件不调剪贴板、不弹 toast，复制由宿主完成。
- 空分组不渲染；全部为空时显示「暂无参数」。
- 两列用 flex 行实现，不用 `<table>`（跨端不稳）；行间分隔用 1rpx divider view，不用单边 `border`（Android 端会补成四边）。
- 长 value 自动换行，不做行数限制与省略号截断。
