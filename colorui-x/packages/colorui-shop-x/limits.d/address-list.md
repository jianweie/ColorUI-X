# 地址列表 限制

- `dataMapOptions` 只认 `id` / `name` / `tel` / `region` / `detail` 五个 key，其余键忽略。
- 地区文本优先取 `region` 字段，缺省由 `formatAddress` 拼省市区街；电话优先取 `tel`，缺省读 `phone`。
- 行内删除、左滑删除与长按删除都先弹 `cu-modal` 二次确认，确认后才发对应事件。
- 行点击同时发 `itemClick` 与 `clickItem`，载荷相同。
- 长按菜单仅在 `longPress=true` 时可用；滑动删除复用 `cu-swipe-action`。
- 标签只识别 `home` / `company` / `school` / `other` 四值，其余原样不显示。
- `url` / `linkType` 为契约透传字段，本件未接线。
- 不请求接口、不持久化、不弹 toast。
