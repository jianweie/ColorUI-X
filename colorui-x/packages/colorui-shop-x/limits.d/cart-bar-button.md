# 购物车栏按钮 限制

- 只作 `cart-bar` 默认插槽的子件使用，不单独承担跳转逻辑：点击只发 `click`，跳转与业务动作由宿主完成。
- `type` 只认 `default` / `primary` / `info` / `success` / `warning` / `error`，未知值按 `default` 灰底处理。
- `size` 只认 `small`（64rpx）/ `normal`（80rpx）/ `large`（96rpx）。
- 形状固定为胶囊圆角，不提供直角档；非 `default` 底色配白字，禁用态统一灰底灰字。
- `disabled=true` 时点击被拦，不发 `click`。
- 不引图标字体、不请求接口、不持久化、不弹 toast。
