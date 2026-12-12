# 搜索历史 限制

- 不请求接口：历史与发现全部由 `recentSearchData` / `searchDiscoverData` 驱动，删除只 emit，由宿主更新数据。
- 不持久化：不写 storage、不缓存搜索词，页面重建即由宿主重新下发数据。
- 图标不引 `cu-icon`：返回 / 删除 / 显隐四个入口按「`*Url` 图片优先、`*Text` 字符兜底」渲染，字符字形（`‹` / `✕` / `◉` / `◎`）的真机显示需按字体核验。
- `deleteType='single'` 首点删除图标只进入删除态，不直接清空；`deleteType='all'` 点删除图标直接发 `delete`。
- `recentSearchCollapse` 以固定 8 条近似「两行」，参考实现源码未消费该 prop；展开 / 收起只改内部状态。
- `clickRightInIcon` 与 `refresh` 只声明不触发：本仓无拍照与刷新入口。
- 文本 prop 传空串一律回退 locale 词条，回退后无法再通过空串显式关闭 `noDiscoverDataText`。
