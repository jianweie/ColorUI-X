# 购物车商品行 限制

- 不请求接口、不持久化、不弹 toast：勾选、数量、删除都只发事件，落库与提示由宿主完成。
- 勾选与数量都是受控值：组件回显 `checked` / `item.quantity`，宿主未回写时显示态不变；组件不改 `item` 原对象。
- 数量上限 `maxCount=0` 时取 `item.stock`；实际值夹在 `[minCount, maxQuantity]`，超上限步进再发一次 `update:quantity` 带上限值。
- 失效行（`item.isInvalid=true`）整行置灰并显示「已失效」，勾选与步进禁用，左滑不可用；`showSwipe=false` 时全行不可滑。
- 左滑删除用 `cu-swipe-action` + `cu-swipe-action-item` 组合（`cu-swipe-action` 只提供容器，滑动手势在 item 上）；删除按钮点击后 `cu-modal` 二次确认，确认才发 `delete`。
- `cu-number-box` 的 `change` 载荷是字符串，组件 `parseInt` 后再夹取；非数字输入忽略。
- 不调剪贴板、不引图标字体（图片加载失败时显示标题首字占位）。
