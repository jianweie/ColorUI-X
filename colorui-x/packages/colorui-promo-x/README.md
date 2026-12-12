安装 `colorui-promo-x` 全量包与安装任意 `cu-promo-*` 单件包**二选一**，不要同时装。

# ColorUI-Promo-X

大促活动楼层组件库：26 件 `cu-promo-*` 组件位（当前交付 25 件，「爱豆值」推二期），覆盖商品、会场、券与营销四族，基于 ColorUI-X（uni-app x）。组件消费 `colorui-x` 的主题 token 与基础件，不修改 `colorui-x` 本体。组件前缀统一为 `cu-promo-`，目录形如 `components/cu-promo-<name>/cu-promo-<name>.uvue`，easycom 自动扫描后可直接在页面里使用，无需 import。

> **小程序端硬性要求**：宿主 `manifest.json` 的 `mp-weixin.optimization.subPackages` 必须设为 `true`，否则业务库组件会编进主包、撞 2 MB 上限。步骤与版本兼容见仓库 `docs/01-交付与接入/组件库接入说明.md`。

## 简介与平台

| 平台 | 本轮口径 |
|---|---|
| App-Android | 支持；组件与演示页已过编译，真机截图矩阵逐件补齐 |
| H5 | 支持；官网详情页的实时预览装载的就是 H5 产物 |
| 微信小程序 | 支持；演示页走 `pages/promo` 分包（`MP-WEIXIN` 条件编译），主包不含 promo 页，主包体量按宿主项目实测；逐件视觉矩阵本轮未取证，只落族页首屏与分包读数 |
| iOS / 支付宝小程序 / 鸿蒙 | 本轮未验收 |

组件不发起网络请求、不做埋点；`click` / `action` / `change` 事件只回传载荷，跳转与埋点由宿主处理。

## 组件清单

### 商品（11）

| 组件名 | 中文名 | 档位数 | 一句话 |
|---|---|---|---|
| `cu-promo-price` | 价格 | 1 | 价格展示：符号、整数、小数、千分位与划线价五段可独立控制。 |
| `cu-promo-tag` | 大促标签 | 1 | 六档预置大促标签皮肤，支持描边与两档字号。 |
| `cu-promo-show-more` | 更多商品 | 1 | 更多 / 收起按钮，带加载与没有更多三态。 |
| `cu-promo-cart` | 购物车样式 | 1 | 购物车条与圆形图标两态，显示数量徽标与合计金额。 |
| `cu-promo-product` | 商品模块 | 6 | 商品卡列表，六档版式，名称与描述按字符数截断。 |
| `cu-promo-product-advance` | 预约 / 预售 / 预告 | 3 | 预约 / 预售 / 预告三态商品卡，按钮文案随状态切换。 |
| `cu-promo-product-limit` | 抢购商品 | 1 | 抢购商品卡：进度条、剩余件数与倒计时组合。 |
| `cu-promo-rank` | 榜单 | 3 | 榜单列表，前三名带金银铜徽标，三档版式。 |
| `cu-promo-shop` | 店铺 | 9 | 店铺卡列表，Logo、距离、粉丝数与进店按钮。 |
| `cu-promo-live` | 直播 | 1 | 直播卡：封面、主播、观看人数与商品缩略条。 |
| `cu-promo-video` | 视频模块 | 1 | 视频卡：封面、时长、作者、播放量与商品条。 |

### 会场（7）

| 组件名 | 中文名 | 档位数 | 一句话 |
|---|---|---|---|
| `cu-promo-hall` | 会场入口 | 1 | 会场楼层入口，卡片网格版式，头部可带标题与更多。 |
| `cu-promo-floor-tab` | 楼层 Tab | 2 | 楼层 Tab，两档皮肤，可横滑并显示分隔线。 |
| `cu-promo-anchor-nav` | 锚点导航 | 2 | 锚点导航，横向或纵向，按宿主滚动量吸顶。 |
| `cu-promo-bottom-bar` | 底部浮层导航 | 1 | 底部浮层导航，含安全区占位与回顶按钮。 |
| `cu-promo-arc-swiper` | 异形轮播 | 1 | 异形轮播，卡片可绕弧排布，也支持平面横排。 |
| `cu-promo-follow-swipe` | 跟随滚动 | 1 | 标签与内容双向联动的跟随滚动容器。 |
| `cu-promo-capsule-words` | 胶囊词 | 1 | 胶囊词条：单行 / 双行两态，可换一批。 |

### 券与营销（6）

| 组件名 | 中文名 | 档位数 | 一句话 |
|---|---|---|---|
| `cu-promo-coupon` | 优惠券 | 1 | 单张优惠券卡：面额、门槛、范围、有效期与状态按钮。 |
| `cu-promo-subsidy-coupon` | 平台补贴券 | 1 | 平台补贴券，平台与会员两段金额分别展示。 |
| `cu-promo-share-coupon` | 分享领券 | 1 | 分享领券卡，显示成团进度与参与者头像。 |
| `cu-promo-star-brand` | 明星品牌 | 1 | 明星品牌宫格，按行横滑展示品牌卡。 |
| `cu-promo-task-list` | 活动任务 | 1 | 活动任务列表，三态按钮与次数进度。 |
| `cu-promo-heart-price` | 心跳价格 | 2 | 心跳价与折线价两档，上下各三个角位文案。 |

### 氛围（1）

| 组件名 | 中文名 | 档位数 | 一句话 |
|---|---|---|---|
| `cu-promo-barrage` | 弹幕 | 1 | 弹幕：多行词条循环滚动，点击单个词条发事件。 |

另有一件「爱豆值」推二期（规格待裁定），本轮不提供组件与单件包，契约保留在 `PROPS.md`；补齐最小语义后即可复产。清单合计 26 件组件位，当前交付 25 件。

## 公共契约

每件组件都原样声明以下六个 props：

| prop | 类型 | 默认 | 说明 |
|---|---|---|---|
| `items` | Array | `[]` | 唯一数据入口；字段结构不改，键名由 `fieldMapping` 覆盖 |
| `fieldMapping` | Object | `{}` | 只覆盖键名，不改变数据结构 |
| `customStyle` | Object | `{}` | 挂到根节点 `:style` |
| `customClass` | String | `''` | 追加到根节点 class |
| `url` | String | `''` | 契约占位，本轮不消费 |
| `linkType` | String | `'navigateTo'` | 契约占位，本轮不消费 |

无列表的标量件（ShowMore / Cart / Price / Tag / Coupon 等）同样声明 `items`，数据走各自标量 props，见 `PROPS.md`。卡片整体跳转统一走 `click` 事件，组件不自己 `uni.navigateTo`。

事件与载荷（类型见 `types.uts`）：

| 事件 | 载荷 | 适用件 |
|---|---|---|
| `click` | `{ item: UTSJSONObject, index: number }` | 有整卡语义的件；Price / Tag / HeartPrice 无事件，AnchorNav 只发 `change`，CapsuleWords 发 `change` + `action` |
| `action` | `{ type: string, item: UTSJSONObject, index: number }` | 有按钮的件，`type` 取值逐件见 `PROPS.md` |
| `change` | `{ value: string, index: number }` | FloorTab / AnchorNav / CapsuleWords / ArcSwiper / FollowSwipe |
| `backTop` | 无 | BottomBar |

插槽规则：

- 每件提供默认插槽（整卡替换）+ 各件定义的具名插槽，不得增删，清单见 `PROPS.md`。
- 具名插槽都带 prop 兜底：不传插槽时按 prop 渲染，传了才整块替换。
- 只提供普通插槽，无作用域插槽；插槽内的事件由宿主自己绑定。

## 主题

颜色只走 `var(--cu-*, 兜底)`，全部落在 `theme/promo-token.scss`。18 个基础变量（R0-2）：

| 变量 | 取值 | 用途 |
|---|---|---|
| `$promo-price` | `var(--cu-color-red, #e54d42)` | 价格红 |
| `$promo-price-line` | `var(--cu-text-placeholder, #888888)` | 划线价 |
| `$promo-card-bg` | `var(--cu-bg-surface, #ffffff)` | 卡片底色 |
| `$promo-border` | `var(--cu-border-light, #eeeeee)` | 卡片描边 |
| `$promo-text-main` | `var(--cu-text-main, #333333)` | 主文字 |
| `$promo-text-sub` | `var(--cu-text-placeholder, #888888)` | 次文字 |
| `$promo-radius` | `16rpx` | 卡片圆角 |
| `$promo-gap` | `20rpx` | 卡片内边距 |
| `$promo-name-size` | `28rpx` | 名称字号 |
| `$promo-desc-size` | `24rpx` | 描述字号 |
| `$promo-name-lines` | `2` | 名称行数 |
| `$promo-tag-red` | `var(--cu-color-red, #e54d42)` | 标签红 |
| `$promo-tag-orange` | `var(--cu-color-orange, #f37b1d)` | 标签橙 |
| `$promo-tag-gold` | `#e08a3e` | 标签金 |
| `$promo-tag-gray` | `var(--cu-color-grey, #8799a3)` | 标签灰 |
| `$promo-badge-gold` | `#e08a3e` | 金牌徽标 |
| `$promo-badge-silver` | `#8c8c8c` | 银牌徽标 |
| `$promo-badge-bronze` | `#a5673f` | 铜牌徽标 |

R1-2 为六档标签皮肤追加 3 条：`$promo-tag-pink`、`$promo-tag-light-bg`、`$promo-tag-text-light`，现文件共 21 条。

主题验收三档：

- 亮色：默认，不挂主题类。
- 暗色：页面根节点挂 `cu-theme-dark`；暗色 + 品牌色时同时挂 `cu-brand-<色>-dark`。
- 品牌色：页面根节点挂 `.cu-brand-*`（purple / cyan / green / orange / pink，取值见 `colorui-x/theme/theme.css`）。

三档各出一张截图；价格红等语义色必须随 `var(--cu-color-red)` 变化，不允许组件内写死颜色。

## 安装与升级

- **全量包（开发真源）**：把整个 `colorui-promo-x` 模块放进宿主 `uni_modules/`，前提是已安装完整 `colorui-x`。
- **单件包**：`npm run promo:dist` 由本模块脚本生成 `cu-promo-*` 单件包（当前 25 个，推二期件除外；产物在 `dist/uni_modules/`，不入库），宿主只装用到的那一件，前提同样是已装完整 `colorui-x`。
- 两种形态**不要同时安装**：全量包与单件包组件路径重名，同时装会冲突。
- 版本锁步：单件包的 `version` 与全量包一致（当前 `0.1.0`），升级时整体替换目录；单件包升级只换对应目录。
- `dist/` 是生成物，不入库；仓库内以全量模块为唯一真源。

## 目录结构

```
colorui-x/uni_modules/colorui-promo-x/
├── components/cu-promo-*/          25 件组件 + 1 件 R0 探针（不属 26 件，默认不进 dist）
├── examples/
│   ├── data/                       8 组示例 JSON（goods / hall / coupons / brands / tasks / rank / shop / live）
│   ├── mock/                       mock 数据
│   ├── snippets/cu-promo-*.uvue.txt 单件示例片段（由 JSON snippet 同步）
│   ├── dirty.uts                   脏数据样例
│   └── field-map.md                字段映射表
├── scripts/                        promo-dist.mjs / promo-single-check.mjs
├── theme/                          promo-token.scss + promo-price / promo-tag / promo-card
├── utils/                          clip.uts / field.uts / price.uts / scroll.uts
├── types.uts                       公共事件载荷类型
└── package.json / README.md / PROPS.md / LIMITS.md / changelog.md / LICENSE
```

组件之间零引用：任一件只消费 `colorui-x` 基础件与自身 `utils/`，组合一律放在页面层。演示页在 `colorui-x/pages/promo/`（`index` / `goods` / `venue` / `marketing`，`?name=<组件名>` 直达单件）。

## 已知限制

平台与行为限制统一收在 `LIMITS.md`（动画、`gap`、内联 `background-image`、`sticky`、渐变、图标字形等），这里不重复表。`PROPS.md` 按件列出全部公开 props / events / slots。
