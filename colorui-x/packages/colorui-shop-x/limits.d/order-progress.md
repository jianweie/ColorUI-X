# 订单进度 限制

- 节点状态优先读节点上的可选 `status`（`done` / `current` / `pending` / `exception`）；缺省时按 `current` 与下标推导。
- `current` 越界时回退到首个 `isActive` 节点，仍无则按第 0 个。
- 节点超过 5 个时强制纵向排布，`vertical` 只用于显式指定。
- 异常节点用颜色与「异常」角标同时表达，不只靠颜色。
- 时间取 `createdAt`，经 `formatMonthDay` 只显示月日。
- 节点数组为空时显示空态文案，不发事件。
- 点击节点只发 `clickNode({ node, index })`，组件不做跳转。
- 不请求接口、不持久化、不弹 toast。
