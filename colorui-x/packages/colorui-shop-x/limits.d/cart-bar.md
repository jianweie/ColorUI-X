# 购物车栏 限制

- 纯容器：不画按钮、不判断子件数量，子件（`cart-bar-icon` / `cart-bar-button` 或自定义内容）必须经默认插槽显式组合，不靠 `hasCapsuleButtons` 一类隐式开关。
- 栏体 `position: fixed`，不占文档流；`placeholder=true` 时组件补 110rpx 等高占位块，宿主也可自行放占位块。
- 安全区开启时栏体与占位块都补 `env(safe-area-inset-bottom)`。
- 同一页面只挂一个吸底件（`docs/01-交付与接入/限制说明.md` 多实例约束）；需要更多按钮就放进默认插槽。
- 不请求接口、不持久化、不弹 toast。
