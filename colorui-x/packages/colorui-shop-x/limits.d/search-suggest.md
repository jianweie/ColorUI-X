# 搜索联想 限制

- 不请求接口、不做防抖：联想数据全部由 `suggests` prop 驱动，输入只 emit `update:keyword`，请求与防抖由宿主负责。
- 不持久化：不写 storage、不缓存联想结果。
- 高亮只支持单一命中段：按 `highlight` 在 `text` 中的首次出现拆成前段 / 命中段 / 后段；多处命中只高亮第一处。
- `maxHistory` 只约束历史分组；`hot` 与 `suggest` 分组不受限。
- 有输入且无 `suggest` 项时保留末尾固定行「搜索 “{keyword}”」，不会编造联想词。
- 不弹 toast、不自带搜索按钮跳转。
