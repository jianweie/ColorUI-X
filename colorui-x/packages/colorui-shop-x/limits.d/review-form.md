# 发布评价 限制

- 不请求接口、不持久化、不弹 toast：校验、上传与落库都由宿主完成，组件只发事件。
- 图片列表是组件内部状态（props 无 `images` 入口，方案 7 props 面）；选图结果立即显示，`submit` 载荷带本地路径，真实上传由宿主在 `upload` 事件里完成。
- `submit` 无论校验是否通过都发；`valid` / `errors` 取自 `validateReview`，错误只在点过一次提交后就地显示。
- 校验规则：星级 1–5；文字少于 5 字报 `contentTooShort`；1–2 星时文字必填报 `contentRequiredForLowScore`；图片数超 `maxImages` 报 `imagesTooMany`；文字超 `maxLength` 报 `contentTooLong`。
- `submitting=true` 时提交点击被拦，不发 `submit`；表单关闭只发 `update:show(false)`，由宿主销毁。
- 不调剪贴板、不引图标字体（勾选用字符 `✓`）。
