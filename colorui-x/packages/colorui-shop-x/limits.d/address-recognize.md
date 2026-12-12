# 地址智能识别 限制

- 解析在宿主侧完成：组件只发 `parse { text }`，不内置地址解析规则。
- `parsed` 为空对象时不显示失败；非空且 `isSuccess=false` 时提示失败，原文保留。
- `parsed` 变化会覆盖预览表单；预览逐项修改不发事件，统一由 `confirm` 输出八字段。
- 确认不受校验拦截：预览全空也发 `confirm`，`isSuccess` 如实为 `false`。
- 粘贴文本上限 500 字，由文本域计数展示。
- 弹层显隐受控：组件只发 `update:show=false` 与 `cancel`。
- `url` / `linkType` 为契约透传字段，本件未接线。
- 不请求接口、不持久化、不弹 toast。
