# 收货确认卡 限制

- 只读 6 个 props，不请求接口、不持久化；收货人 / 手机号的脱敏由宿主负责。
- 确认收货必须过内部 `cu-modal` 二次确认；确认后只发 `confirm`，组件不改 `status`，也不收起外部页面。
- `status='signed'` 时按钮为「已完成」并禁用；`showConfirm=false` 时不渲染按钮；其他 `status` 值按 `pending` 渲染。
- 地址最多两行（`max-height` + `overflow`），不提供展开；点击只发 `clickAddress { address }`，地址为空不发。
- 「查看物流」只发 `clickLogistics { status }`，组件不跳转、不请求物流。
- 四个文本字段全空时渲染空态，不渲染确认按钮。
- 无 `loading` / `error` prop，加载与错误态由宿主在外层处理。
- 不弹 toast。
