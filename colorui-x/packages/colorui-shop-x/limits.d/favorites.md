# 收藏夹 限制

- 两栏共用一套卡片，但只按条目自带的 `type` 过滤：`type` 为空串的条目两栏都显示（宿主已按栏取数时不受影响），本件不猜缺字段条目属于哪一栏。
- 空态文案按 `type` 两档：`goods` → 「暂无收藏商品」，`shop` → 「暂无收藏店铺」；`type` 传第三值按 `goods` 处理。
- `change-type` 只在点非当前栏时发，点当前栏不发；`type` 是受控值，宿主回写才切栏。
- 价格行只在条目 `type != 'shop'` 且 `priceFen > 0` 时出现：店铺收藏的 `priceFen` 恒为 0，不渲染「¥0.00」。
- 失效条目置灰走显式修饰类（`__card--muted` / `__title--muted`，uvue 只支持单类选择器），勾选、取消收藏与 `click` 照常可用，不锁交互。
- 失效标与原因行了来自 `isInvalid` / `invalidReason`：`invalidReason` 为空只出标不出行，超长不截断。
- 单条与批量取消复用同一个 `cu-modal` 二次确认（批量一次确认），确认后先关弹窗再 emit；无 `id` 的条目点「取消收藏」不发 `cancel`。
- `update:selectedIds` 载荷是新的 id 数组本身；「全选」只并入当前栏 id、「取消全选」只摘掉当前栏 id，跨栏选中不受影响。
- `batch-cancel` 的 `ids` 与底部「已选 N 条」同源，都取「当前栏 ∩ `selectedIds`」，不把其他栏的选中一并删掉。
- 不读 `ShopFavorite` 外层的 `total` / `isEditing` / `invalidCount`：条数本件自己按当前栏统计，管理态只看 `editing`。
- 加载更多按钮只看 `hasMore`（非加载中才出），不自动分页、不请求接口；`cancel` / `batch-cancel` 也不改数据，由宿主删完再换 `items` 传入。
- 金额一律走 `formatFen` + `shopCurrencySymbol`；不持久化、不弹 toast。
- `loading` 只替换分栏行以下的列表区，分栏行、`footer` 插槽与加载中之外的 `hasMore` 按钮位仍按条件渲染。
