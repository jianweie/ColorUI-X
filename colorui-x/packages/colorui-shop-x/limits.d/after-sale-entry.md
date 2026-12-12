# 售后入口 限制

- 不支持按商品件级过滤动作：只看整单 `status`、`afterSaleId` 与 `afterSaleDeadline`。
- 不处理售后状态细分：已申请售后时只给「撤销」，撤销是否可点由宿主判定。
- 仅按 `afterSaleDeadline` 的日期部分判过期，不重算自然日、不读 `updatedAt`。
- 不处理动作点击后的流程：只发 `click { action, order }`，跳转、弹层、提交都由宿主做。
- 不支持网络与本地持久化：不请求接口、不持久化、不弹 toast；「更多」原地展开，不弹层。
