# 自提点 限制

- 只读 `points` 数组，不请求接口、不做距离排序；排序与筛选由宿主完成。
- 距离字段只认字典的 `distance`（米），不读方案 §6.8 的 `distanceMeters`；营业时间只认 `workTime`，不读 `businessHours`（台账 192）。
- 导航只发 `navigate { latitude, longitude, name }`，不调平台导航；字典无坐标时载荷回落 `0`，宿主需自行补齐。
- 选中态只认 `selectedId`，数据里的 `isSelected` 不生效。
- 拨号按钮只在 `showPhone=true` 且 `phone` 非空时出现；只发 `call`，不调平台拨号。
- `loading=true` 时列表、空态与重试都不渲染，只显示加载图标。
- 不持久化、不弹 toast。
