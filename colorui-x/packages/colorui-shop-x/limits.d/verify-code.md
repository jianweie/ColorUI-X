# 核销码 限制

- 只读 6 个 props，不请求接口、不持久化；码与二维码均由宿主下发。
- 二维码只渲染 `qrUrl` 图片，不生成二维码、不引第三方库；`qrUrl` 为空时不渲染图片区。
- `code` 只按空格分组展示，每 4 位一组；`copy` 载荷是去掉空格后的数字，组件不调剪贴板。
- `status` 只认 `valid` / `used` / `expired` 三值，未知值按 `valid` 渲染。
- `expiresAt` 是毫秒时间戳；`<=0` 不显示倒计时。倒计时归零只发 `expired`，组件不改 props，本地置灰罩。
- `expired` 由内部 `cu-count-down` 的 `finish` 触发，宿主切换 `status='expired'` 前灰罩已生效。
- 不做亮度调节，`brightnessTip` 只控制文案显隐。
- 不弹 toast。
