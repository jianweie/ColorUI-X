# 订单取消面板 限制

- 弹层 6 条（`show` / `popupTitle` / `closeOnClickOverlay` / `round` / `height` / `safeAreaInsetBottom`）由参考件的 `popupProps` 扁平化而来；`buttonProps` / `textAreaProps` 不透传，按钮与文本域走本库默认样式。
- `cancelReason` 元素按 `{ reason }` 消费，其余字段原样随 `submitBtn.item` 回传。
- `switchStatus` 表示「其他原因文本是否非空」，不是参考件的开关语义。
- 单选只是视觉，选中逻辑由面板自管；`canCancelReason=true` 时再次点击已选行可反选。
- 每次打开面板清空已选原因与文本。
- 关闭只发 `close`，不改 `show`；提交只发 `submitBtn`，不自动关闭。
- 不请求接口、不持久化、不弹 toast。
