# 积分抵扣行 限制

- 汇率宿主换算：组件只展示 `deductFen`，不做积分到金额的计算，也不读汇率配置。
- `enabled` / `points` 受控：组件只发 `update:enabled` / `update:points`，不自行翻转开关。
- 输入超上限（`maxPoints`，为 0 时取 `availablePoints`）时夹到上限、回写 `update:points`（上限值）并显示超限提示。
- `availablePoints=0` 时整行禁用：开关不可点、输入区不渲染、副标题显示「暂无可用积分」。
- 开关关闭保留上次积分值，组件不清零。
- 输入只取数字字符，空输入按 0 处理；不处理小数积分。
- 替换 `extra` 插槽不改变上述约束。
- 不请求接口、不持久化、不弹 toast。
