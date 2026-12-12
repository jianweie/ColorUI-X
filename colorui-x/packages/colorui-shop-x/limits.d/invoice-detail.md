# 发票详情 限制

- 不写剪贴板、不调下载 API：`copy` / `download` 只 emit 原文与 URL，由宿主执行。
- 不解析嵌套金额结构：直接读平铺的 `invoice.amountFen`（分）。
- 不支持多张发票或列表：一件只承载一张 `ShopInvoice`。
- 状态只认 `pending` / `issued` / `rejected`，其它值显示 `-`，不做状态映射扩展。
- `issuedAt` 只做 ISO 字符串截取，不转时区、不做相对时间换算。
- 空态只按 `id` / `title` / `invoiceNo` 三项判定，不做字段级骨架屏。
- 不请求接口、不持久化、不弹 toast；`loading` 只替换主体，不锁 header / footer 插槽。
