# 收票地址编辑 限制

- 地区选择复用 `cu-cascader`，不内嵌地址弹窗组件；地区树完全由宿主经 `regionData` 提供，组件不内置省市区数据。
- 校验只判非空（默认 `name` / `tel` / `region` / `address` 四项），手机号格式不校验。
- 校验不通过不发 `save`，错误在行内提示。
- `save` 载荷按实体 `receive-invoice` 字段输出，另带参考的 `region` 文本；`ext` 原样透传，可能为空对象。
- `addressChange` 只在级联确认时发，列间切换不发；取消只发 `addressClose`。
- `data.showSaveBtn` 置 `false` 时隐藏保存按钮（参考实现声明未消费，本仓按声明补齐）。
- `url` / `linkType` 为契约透传字段，本件未接线。
- 不请求接口、不持久化、不弹 toast。
