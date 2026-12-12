# 开票信息选择 限制

- 不内置抬头 / 收票人编辑表单：行尾「编辑」只 emit `click-title` / `click-receive { item, index }`，编辑弹层由宿主提供。
- 不自动选中默认抬头或默认收票人：`isDefault` 只用于显示默认标。
- 邮箱只校验 trim 后非空，不校验格式、不做域名白名单。
- 错误只在提交后汇总展示，不定位到具体输入框，也不阻断输入。
- `contents` 只归一 `detail` / `category` 两个枚举与「商品明细」/「商品类别」两个标签，其余字符串按原值输出。
- 字段口径固定为 `ShopInvoiceSelection.receiveInvoiceId`，不兼容方案 §6.7 的 `receiveId` 写法。
- 不请求接口、不持久化、不弹 toast；`loading` 只替换主体，不锁 header / footer 插槽。
