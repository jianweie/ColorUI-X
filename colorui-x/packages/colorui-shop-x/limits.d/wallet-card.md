# 钱包余额卡 限制

- 只渲染余额与冻结两个数：`ShopWallet` 的 `updatedAt` / `canWithdraw` / `withdrawTip` 不在卡面 5 条 props 内，本件不读、不渲染，也不为它们加 prop。
- 不接支付：`recharge` / `click-detail` 只 emit，不调接口、不跳页、不写存储、不弹 toast。
- 充值按钮的主/次级只看 `balanceFen` 是否为 0，不可配；`showRecharge=false` 时整按钮消失，不留占位。
- 冻结行只在 `frozenFen > 0` 时出现；冻结与余额不相加、不校验「冻结 + 余额 ≤ 总额」。
- 金额格式化唯一走 `formatFen`：组件不自行除 100、不自行拼货币符号；货币符号取 `shopCurrencySymbol`，本件不提供覆盖入口。
- `loading` 只替换金额、冻结、操作三行，卡头标签行与 `extra` / `footer` 插槽仍渲染。
- 负数分不夹到 0：`balanceFen` / `frozenFen` 传负值按 `formatFen` 的结果原样显示。
