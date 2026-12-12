# 卡券包 限制

- 不按分栏过滤：`activeStatus` 只决定高亮、排序方向与空态文案，`coupons` 需宿主按栏分次传入；把三态混传会一并渲染到当前栏。
- 不存档位：点分栏只发 `change-status { status }`，宿主回写 `activeStatus` 才切栏。
- 不做领券 / 用券：`use` / `click` / `load-more` / `retry` 只 emit，不调接口、不写存储、不改券状态。
- 置灰与按钮按每条券自身 `status` 判，不按当前分栏判：`locked` 出现在「可使用」栏也会置灰、按钮变「查看详情」。
- 排序只对 `available` 生效：其余分栏保持传入顺序；`expiresAt` 只取 `YYYY-MM-DD` 段换算毫秒，同日视为相等。
- 临期阈值固定 3 天且只对 `available` 生效，不可配；`expiresAt` 解析失败不标临期。
- 不读 `isBest` / `isSelected` / `isUsable` / `discountFen`：卡面未定义推荐角标与选中态，本件一律不渲染。
- 分栏数量只从 `counts` 读三键，缺失记 0，不与 `coupons.length` 校对。
- 不请求接口、不持久化、不弹 toast；`loading` 只替换券列表区，分栏行仍渲染。
