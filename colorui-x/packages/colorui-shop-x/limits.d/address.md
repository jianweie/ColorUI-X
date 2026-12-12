# 地址选择 限制

- 弹层显隐受控：`show` 由宿主传入，组件只发 `close` / `closeMask`，不自行关闭。
- 地区数据由宿主传入，组件不内置省市区；`clickItem` 只发事件，不回查接口。
- `selected` 变化会重置内部下钻路径；`type` 变化会切换模式。
- `elevator` 模式为四列同屏（电梯式），列高由 `height`（px）控制；不受支持的首字母索引未实现。
- 遮罩点击仅在 `closeOnClickOverlay=true` 时先发 `close` 再发 `closeMask { closeWay: 'mask' }`；关闭按钮发 `closeMask { closeWay: 'cross' }` 与 `close`。
- `defaultIcon` / `selectedIcon` / `closeBtnIcon` / `backBtnIcon` 四条图标名声明未消费（基础件无 `cu-icon`）。
- `url` / `linkType` 为契约透传字段，本件未接线。
- 不请求接口、不持久化、不弹 toast。
