# 地址编辑 限制

- 表单数据受控回填：`addressInfo` 变化会重置表单与报错，组件不自行拉取地址详情。
- 保存前逐项校验姓名 / 手机号 / 地区 / 详细地址，不通过时不发 `save`，错误在行内提示。
- 保存载荷只出 `region` 文本与 `regionIds`，不拆省市区街；需要逐段时由宿主持 `regionData` 反查。
- 地区选择复用 `cu-cascader`，取消只发 `closeAddress`，不回填。
- 单项输入只发 `change { value, tag }`，不做防抖与格式化。
- `url` / `linkType` 为契约透传字段，本件未接线。
- 不请求接口、不持久化、不弹 toast。
