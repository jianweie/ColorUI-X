# 会员卡 限制

- 不做升级 / 续费动作：`click-upgrade` / `click-renew` / `click-benefit` 只 emit，不跳页、不调接口、不写存储。
- 不扩展等级档位：颜色修饰类只覆盖字典 `member.level` 五档（`normal` / `silver` / `gold` / `platinum` / `diamond`），其余 code 一律走 `--unknown` 中性色，不猜档名。
- 不自判满级：满级只按 `utils/account.uts` 的 `nextLevel(level) == level` 判，不看 `nextGrowth` 是否为 0。
- 权益不做查看更多：只渲染前 6 条，第 7 条起折叠；段尾「查看全部」是静态文字，卡面未定义对应事件，故不 emit。
- 权益元素只认 string：非字符串元素直接跳过，不做对象到文案的字段映射。
- 到期只做日期段展示：`expireAt` 只取 ISO 前 10 位，不转时区、不做剩余天数换算；续费阈值固定 30 天，不可配。
- 不写 CSS 背景：背景只能由 `background` 插槽提供（静态门 S2 禁 `background-image`），权益与等级标识都不引图标。
- 不请求接口、不持久化、不弹 toast；`loading` 替换整个主体，只保留 `background` 插槽。
