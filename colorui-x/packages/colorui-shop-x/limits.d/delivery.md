# 配送方式及时间 限制

- 弹层显隐受控：`show` 由宿主传入，组件只发 `closeMask` / `close` / `confirm`，不自行关闭、不发 `update:show`。
- 模式由 `deliveryDateData` 形状推断，没有 `mode` prop；三档互斥，混合形状按「精确时段」处理。
- 确定按钮在日期模式要求已选日期、其余模式要求已选时段；未选满时禁用且不发 `confirm`。
- 三种模式内部自绘，不 import `delivery-date` / `delivery-datetime` / `delivery-datetime-accurate`；与子件的 UI 细节不保证逐像素一致。
- 参考实现的弹层样式与动画时长三项未保留：本仓 `cu-popup` 无动画层，圆角改由 `round` 透传。
- 参考实现的 `onSure` 收为 `confirm`；载荷 `item` 在日期模式为日期对象、其余模式为时段对象。
- 只能选到已展示的日期与时段；不请求接口、不持久化、不弹 toast。
