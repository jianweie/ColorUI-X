# 全局配置 限制

- 不请求接口：本件只接收 props 并写内存 store，不发起任何网络请求。
- 不持久化：货币符号 / 日期格式 / 默认图只存在内存，不写 storage、不新增 storage key；语言切换沿用 colorui-x `cuSetLocale` 既有行为。
- 不校验语言码：`locale` 原样交给 `cuSetLocale`，无法识别的码不切语言、不报错。
- 不消费业务实体：不接任何 `Shop*` 实体，不渲染业务内容，只提供一个默认插槽。
