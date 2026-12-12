# 配送日期 限制

- `activeKey` 为 ISO 日期串，默认空串；参考实现的数值键 `9999` 不适用。
- 只渲染 `data` 给定的日期，不做日期推算、不过滤过期。
- `isDisabled=true` 只置灰，不发 `select`；选中态只由 `activeKey` 决定，组件不改写 `activeKey`。
- 短日期取 ISO 串第 6–10 位；非 ISO 串原样显示。
- 横向滚动条隐藏；`scroll-view` 只支持横向滑动，不支持拖动。
- 不请求接口、不持久化、不弹 toast。
