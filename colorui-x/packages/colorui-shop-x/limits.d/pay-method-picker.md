# 支付方式选择 限制

- 组件不调用支付 SDK、不生成订单、不弹 toast；`submit` 只把选中方式交给宿主。
- `value` / `agreed` 受控：组件只发 `update:value` / `update:agreed`，不自行选择或勾选。
- 余额不足判定：仅 `balanceFen>0` 且 `amountFen>balanceFen` 时置灰，提示「余额不足，还差 ¥x」；提示优先于 `disabledReason`。
- `isDisabled=true` 的行置灰并不可选，`disabledReason` 作为提示文案。
- 提交禁用条件：`submitting=true`、未选支付方式、或 `showAgreement=true && agreed=false`。
- 替换 `footer` 插槽后，提交按钮的禁用与加载逻辑由宿主负责；协议链接始终由组件发 `clickAgreement`。
- 金额只展示：标题金额走 `formatFen(amountFen)`，不重算手续费或优惠。
- 空列表渲染「暂无可用支付方式」文案。
- 不请求接口、不持久化、不弹 toast。
