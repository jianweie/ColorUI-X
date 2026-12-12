# changelog

## 0.1.0（2026-10-31）

- 12 件组件全部实现：`cu-bingo-hiteggs`（砸金蛋）、`cu-bingo-gift-box`（神秘大礼盒）、`cu-bingo-shake-dice`（摇骰子）、`cu-bingo-turntable`（大转盘）、`cu-bingo-square-nine`（九宫格）、`cu-bingo-scratch-card`（刮刮卡）、`cu-bingo-marquee`（跑马灯抽奖）、`cu-bingo-lotto-roll`（滚动抽签）、`cu-bingo-doll-machine`（抓娃娃机）、`cu-bingo-gift-rain`（红包雨）、`cu-bingo-luck-shake`（摇一摇）、`cu-bingo-guess-gift`（猜盲盒）。
- 主题层：`theme/bingo-token.scss` 与 `theme/bingo-theme.css`，六套风格 A–F（`cu-bingo-style-a` ～ `cu-bingo-style-f`）及暗色覆盖类，语义变量统一 `--cu-bingo-*`。
- 风格运行时：`store/style.uts`（`cuBingoStyleList` / `cuBingoStyle` / `setBingoStyle` / `cuBingoStyleRootClass`）。
- 类型与工具：`types.uts`（6 个实体 + 5 个事件载荷 + `strOf` / `prizeFrom` / `prizeListFrom`）、`utils/ticker.uts`、`utils/random.uts`、`utils/ease.uts`。
- 数据与接口样板：`examples/data/`（奖品、活动、抽奖响应）、`examples/schema/`（3 份 JSON Schema）、`examples/openapi.json`（只定义 `POST /api/bingo/draw`）、`examples/mock/draw.uts`。
- 内置素材：12 张奖品图（256×256）+ 12 张道具图（320×320），PNG、单张 ≤40KB、合计 322.8KB。
- 分发脚本：`scripts/bingo-dist.mjs` 生成 12 个单件包到仓库根 `dist/uni_modules/`（不入库）；`scripts/bingo-single-check.mjs` 校验单件包结构、素材引用与文档。
- 文档：模块 `README.md` / `PROPS.md` / `LIMITS.md` / `changelog.md`；仓库根 `docs/01-交付与接入/bingo-api/` 下 12 份组件 API 文档与 `_types.md`；`docs/01-交付与接入/Bingo-数据与接口规范.md`。
- 演示页：`pages/bingo/index` 总览 + 12 件独立演示页（`pages/bingo/<slug>`）。
