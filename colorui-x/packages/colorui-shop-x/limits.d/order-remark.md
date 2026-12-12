# 订单备注 限制

- 面板显隐受控：`show` 由宿主传入，组件只发 `close`，不自行关闭。
- 参考件的 `visible` 在本库统一改名为 `show`。
- 初始文本取 `remark` 属性；后续 `remark` 变化会覆盖内部文本。
- 点标签时按「空则置值，否则空格拼接」追加，同时发 `clickTag` 与 `change`。
- `change` / `submit` / `close` / `clickOverlay` 的载荷都是当前备注字符串，`open` 无载荷。
- 文本域字数统计常开，上限由 `maxLength` 控制。
- 不请求接口、不持久化、不弹 toast。
