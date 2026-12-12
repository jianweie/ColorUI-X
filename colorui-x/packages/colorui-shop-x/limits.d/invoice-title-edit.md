# 发票抬头编辑 限制

- 表单数据受控回填：`data` 变化会重建表单并清空报错，组件不自行拉取抬头详情。
- 校验不拦截提交：`valid=false` 也发 `submit`，是否终止由宿主决定。
- 专票的纳税人识别号输入框只读，不参与校验；切换抬头类型会清空税号报错。
- 提交按钮文案仅认 `submitButtonText` 与词条，不读 `data` 里的按钮字段。
- `titleType` prop 非空时优先于 `data.titleType`。
- `url` / `linkType` 为契约透传字段，本件未接线。
- 不请求接口、不持久化、不弹 toast。
