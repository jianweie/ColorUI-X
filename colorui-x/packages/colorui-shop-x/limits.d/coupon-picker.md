# 优惠券选择 限制

- 面板显隐受控：关闭只发 `update:show(false)`，组件不自行改 `show`。
- 选中只改组件内高亮并发 `select`；`confirm` 才是宿主的最终确认信号，组件不自行关闭面板。
- 「不使用优惠券」的载荷固定为 `{ coupon: {} }`，宿主按空对象判定。
- 不可用券置灰且点按不发事件；不可用原因取 `reason` 原样展示。
- `bestId` 与券上的 `isBest` 任一命中即标「推荐」，组件不比较优惠力度。
- 加载态拦截列表点选与「不使用」；`onlyUsable` 开关不受加载态限制。
- 替换 `header` / `empty` / `footer` 插槽后，关闭、重试与确认逻辑由宿主负责。
- 金额、门槛与到期日只展示：`discountFen` 走 `formatFen`，`expiresAt` 取 ISO 串前 10 位。
- 不请求接口、不持久化、不弹 toast。
