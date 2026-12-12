# 评价概览 限制

- 不请求接口、不持久化：评分、标签、摘要全部由 `summary` / `tags` prop 驱动。
- `summary.tags` 不消费：标签一律走 `tags` prop，避免两处来源不一致（R3-1 报告偏差）。
- 标签只取前 8 个；超出显示「更多」，`clickAll` 只发事件，组件不自行展开或跳转。
- `activeTag` 为受控值：点击只 emit `clickTag`，选中态需宿主回传；`activeTag=''` 时不选中任何标签。
- 星级取 `Math.floor(score + 0.5)` 后由只读 `cu-rate` 渲染，不支持半星。
- 首条摘要固定两行高度截断，不渲染省略号；无 `summary.latest.content` 时整块隐藏。
- 不展示各星级占比条（方案 §6.2 提到的占比能力未实现，见 R3-1 报告偏差）。
