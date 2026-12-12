# changelog

## 0.1.0（2026-10-30）

- 初始化模块骨架：`package.json`、`README.md`、`PROPS.md`、`LIMITS.md`、`changelog.md`、`LICENSE`，以及 `components/`、`utils/`、`theme/`、`scripts/`、`examples/` 空目录。
- 26 件组件位落地：商品 11、会场 7、券与营销 6、氛围 2；其中 25 件实建，`cu-promo-idol-beans` 推二期（D6 未裁定，不建文件）。
- 双形态：全量包 `colorui-promo-x` 与 `promo-dist.mjs` 生成的单件包（当前 25 个，`dist/` 不入库），版本锁步，单件包门禁由 `promo-single-check.mjs` 覆盖。
- 公共契约：六条共用 props、`click` / `action` / `change` / `backTop` 四类事件与 `types.uts` 载荷类型；默认插槽 + 具名插槽，无作用域插槽。
- 主题与示例：`theme/promo-token.scss` 颜色只走 `var(--cu-*)`；`examples/data/` 8 组 JSON、`examples/field-map.md` 字段映射表、`examples/snippets/` 单件示例片段。
- 文档：`README.md` 八节交付说明、`PROPS.md` 由 `docs/04-测试与验收/实测记录/_promo_props_md.mjs` 从 `docs/05-运维与发布/大促-组件元数据.json` 生成、`LIMITS.md` 收 7 条平台限制。
