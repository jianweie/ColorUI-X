# 订单详情头部 限制

- 状态图形用几何色块占位，不引入图标字体；需要真实图标时替换 `icon` 插槽。
- `theme` 只认 `success` / `warning` / `danger` / `neutral` 四档，其余值按 `primary` 处理。
- `status` 只认 `pending-payment` / `pending-shipment` / `pending-receipt` / `completed` / `closed` / `after-sale` 六个短码，其余按 `unknown` 取文案；`statusText` 非空时优先。
- 倒计时归零只发一次 `countdownFinish`；`countdownMs` 重新变为正数后才允许再次触发。
- 副标题固定 2 行截断，超长不展开。
- 进度行点击只发 `clickProgress`，组件不做跳转。
- 不请求接口、不持久化、不弹 toast。
