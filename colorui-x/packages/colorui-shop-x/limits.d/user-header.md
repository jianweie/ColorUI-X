# 账户头部 限制

- 不做登录：`click-login` / `click-avatar` / `click-member` / `click-setting` 只 emit，不跳页、不调任何登录 API。
- 不接管订单入口数据：宫格只渲染 `orderEntries` 前 4 条非 `all` 项，不自行按订单状态取数、不补「待付款 / 待发货 / 待收货 / 待评价」四格缺位。
- 不做等级进度：`ShopUser.memberLevel` / `memberGrowth` / `memberNextGrowth` 三字段本件不读，成长值进度是 `cu-shop-member-card` 的职责。
- 不自行脱敏：手机号一律交 `utils/address.uts` 的 `maskPhone`，本件不拼星号、不校验号码格式。
- 不写 CSS 背景：背景只能由 `background` 插槽提供（静态门 S2 禁 `background-image`），本件不引 `cu-icon`、会员标识只用文字徽标。
- 角标无数值上限处理：`count` 取整后原样显示，不折叠成「99+」。
- 不请求接口、不持久化、不弹 toast；`loading` 替换整个主体（含宫格），只保留 `background` 插槽。
