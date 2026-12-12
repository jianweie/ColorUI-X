# 配送提示条 限制

- 只展示与发事件：点按只发 `click`，配送方式选择面板与运费重算由宿主接。
- `estimateAt` 经 `utils/shop-date.uts` 的 `formatMonthDay` 取 ISO 串月日：中文 locale 显示「M月D日」，英文 locale 显示 `YYYY-MM-DD`；不解析时区、不做日期加减、不算「还剩几天」。
- `feeFen<=0` 一律显示「免运费」，不区分 0 与负数。
- `type` 只认 `express` / `pickup` / `local-delivery` 三档，未知值按快递处理。
- `clickable=false` 时不显示箭头且点按被拦，不发 `click`。
- `detail` 非空时原样展示，不再拼运费与预计送达。
- 不请求接口、不持久化、不弹 toast。
