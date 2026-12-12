# 大促组件字段映射表

- 默认路径相对每条 item 的根；`a.b` 与 `a[0].b` 都是 `promoPick` 支持的点路径。
- 别名按 `promoField` 的 `fallbacks` 顺序尝试，首个非空命中；`fieldMapping` 的同名覆盖优先。
- 缺省行为只写渲染结果：`整块隐藏` = 对应子块不渲染；`用 fallback 文案` = 渲染固定兜底文案。
- `product` / `goods` / `tasks` / `brands` 是语义容器名，不一定与同名 JSON 文件的键重合。

| 语义键 | 默认路径 | 常见别名 | 类型 | 缺省行为 | 使用组件 |
|---|---|---|---|---|---|
| `id` | `id` | `anchorId` | string | 整块隐藏（缺主键的条目跳过） | `cu-promo-product`、`cu-promo-product-advance`、`cu-promo-product-limit`、`cu-promo-rank`、`cu-promo-shop`、`cu-promo-live`、`cu-promo-video`、`cu-promo-hall`、`cu-promo-floor-tab`、`cu-promo-anchor-nav`、`cu-promo-bottom-bar`、`cu-promo-arc-swiper`、`cu-promo-follow-swipe`、`cu-promo-star-brand`、`cu-promo-task-list` |
| `kind` | `kind` | — | string | 按 `coupon` 渲染 | `cu-promo-coupon`、`cu-promo-subsidy-coupon`、`cu-promo-share-coupon` |
| `image` | `image` | `pictureUrl`、`img`、`bImg`、`cImage` | string | 整块隐藏 | `cu-promo-product`、`cu-promo-product-advance`、`cu-promo-product-limit`、`cu-promo-rank`、`cu-promo-hall`、`cu-promo-arc-swiper`、`cu-promo-follow-swipe` |
| `name` | `name` | `title`、`cName`、`shopName`、`shopInfo.shopName` | string | 用 fallback 文案（`未命名`） | `cu-promo-product`、`cu-promo-product-advance`、`cu-promo-product-limit`、`cu-promo-rank`、`cu-promo-shop`、`cu-promo-floor-tab`、`cu-promo-anchor-nav`、`cu-promo-bottom-bar`、`cu-promo-arc-swiper`、`cu-promo-follow-swipe`、`cu-promo-star-brand`、`cu-promo-task-list` |
| `desc` | `desc` | `subTitle`、`subtitle`、`cDesc` | string | 整块隐藏 | `cu-promo-product`、`cu-promo-product-advance`、`cu-promo-product-limit`、`cu-promo-rank`、`cu-promo-floor-tab`、`cu-promo-task-list` |
| `price` | `price` | `pPrice` | number | 整块隐藏 | `cu-promo-product`、`cu-promo-product-advance`、`cu-promo-product-limit`、`cu-promo-rank`、`cu-promo-follow-swipe` |
| `linePrice` | `linePrice` | — | number | 整块隐藏 | `cu-promo-product`、`cu-promo-product-advance`、`cu-promo-product-limit`、`cu-promo-rank` |
| `tag` | `tag` | — | string | 整块隐藏 | `cu-promo-product`、`cu-promo-product-advance`、`cu-promo-product-limit`、`cu-promo-rank`、`cu-promo-shop` |
| `sold` | `sold` | — | number | 整块隐藏 | `cu-promo-product`、`cu-promo-product-advance`、`cu-promo-product-limit` |
| `url` | `url` | — | string | 点击不发跳转，事件仍发 | `cu-promo-product`、`cu-promo-product-advance`、`cu-promo-product-limit`、`cu-promo-shop` |
| `value` | `value` | — | number | 用 fallback 文案（`0`） | `cu-promo-coupon` |
| `threshold` | `threshold` | — | number | 整块隐藏 | `cu-promo-coupon`、`cu-promo-subsidy-coupon` |
| `scope` | `scope` | — | string | 整块隐藏 | `cu-promo-coupon` |
| `validTime` | `validTime` | — | string | 整块隐藏 | `cu-promo-coupon`、`cu-promo-subsidy-coupon` |
| `status` | `status` | — | string | 按各件默认档：券件 `available`；任务件按次数推导 | `cu-promo-coupon`、`cu-promo-share-coupon`、`cu-promo-task-list` |
| `skin` | `skin` | — | string | 按 `red` 渲染 | `cu-promo-coupon` |
| `platformAmount` | `platformAmount` | — | number | 整块隐藏 | `cu-promo-subsidy-coupon` |
| `memberAmount` | `memberAmount` | — | number | 整块隐藏 | `cu-promo-subsidy-coupon` |
| `claimed` | `claimed` | — | boolean | 按 `false` 渲染 | `cu-promo-subsidy-coupon` |
| `needCount` | `needCount` | — | number | 整块隐藏 | `cu-promo-share-coupon` |
| `joinedCount` | `joinedCount` | — | number | 用 fallback 文案（`0`） | `cu-promo-share-coupon` |
| `avatars` | `avatars` | — | string[] | 整块隐藏 | `cu-promo-share-coupon` |
| `buttonText` | `buttonText` | — | string | 用 fallback 文案（`cu-promo-coupon` / `cu-promo-subsidy-coupon` 为 `立即领取`；`cu-promo-share-coupon` 为 `分享领券`） | `cu-promo-coupon`、`cu-promo-subsidy-coupon`、`cu-promo-share-coupon` |
| `title` | `title` | `name`、`cName` | string | 整块隐藏 | `cu-promo-hall`、`cu-promo-live`、`cu-promo-video` |
| `subtitle` | `subtitle` | `desc`、`cDesc` | string | 整块隐藏 | `cu-promo-hall`、`cu-promo-star-brand` |
| `items` | `items` | `list`、`goods` | object[] | 整块隐藏 | `cu-promo-hall` |
| `rank` | `rank` | `rankNo` | number | 整块隐藏（徽标不渲染） | `cu-promo-rank` |
| `medalColor` | `medalColor` | — | string | 用主题金银铜 token | `cu-promo-rank` |
| `logo` | `logo` | `logoUrl`、`shopInfo.logoUrl`、`image` | string | 整块隐藏 | `cu-promo-shop`、`cu-promo-star-brand` |
| `distance` | `distance` | `cDistance` | string | 整块隐藏 | `cu-promo-shop` |
| `followers` | `followers` | `followCount`、`shopInfo.followCount` | number | 整块隐藏 | `cu-promo-shop` |
| `cover` | `cover` | `pictureUrl`、`indexImage` | string | 整块隐藏 | `cu-promo-live`、`cu-promo-video` |
| `liveStatus` | `liveStatus` | — | string | 按 `preview` 渲染 | `cu-promo-live` |
| `viewers` | `viewers` | — | number | 整块隐藏 | `cu-promo-live` |
| `anchor` | `anchor` | — | string | 用 fallback 文案（`主播`） | `cu-promo-live` |
| `goods` | `goods` | — | object[] | 整块隐藏 | `cu-promo-live` |
| `src` | `src` | `videoUrl` | string | 整块隐藏（只留封面） | `cu-promo-video` |
| `duration` | `duration` | `videoDuration` | number | 整块隐藏 | `cu-promo-video` |
| `author` | `author` | `authorName` | string | 用 fallback 文案（`作者`） | `cu-promo-video` |
| `authorAvatar` | `authorAvatar` | `authorPic` | string | 整块隐藏 | `cu-promo-video` |
| `pageView` | `pageView` | — | number | 整块隐藏 | `cu-promo-video` |
| `productImage` | `product.image` | `subSku[0].img` | string | 整块隐藏 | `cu-promo-video` |
| `productName` | `product.name` | `subSku[0].name` | string | 用 fallback 文案（`商品`） | `cu-promo-video` |
| `productPrice` | `product.price` | — | number | 整块隐藏 | `cu-promo-video` |
| `product` | `product` | — | object | 整块隐藏（商品条不渲染） | `cu-promo-video` |
| `tasks` | `tasks` | `items` | object[] | 整块隐藏 | `cu-promo-task-list` |
| `times` | `times` | — | number | 用 fallback 文案（`0`） | `cu-promo-task-list` |
| `maxTimes` | `maxTimes` | — | number | 整块隐藏（次数行不渲染） | `cu-promo-task-list` |
| `actionText` | `actionText` | `buttonText` | string | 用 fallback 文案（`去完成` / `继续`） | `cu-promo-task-list` |
| `brands` | `brands` | `items` | object[] | 整块隐藏 | `cu-promo-star-brand` |
| `icon` | `icon` | `pictureUrl`、`img`、`cImage` | string | 整块隐藏 | `cu-promo-floor-tab`、`cu-promo-bottom-bar` |
| `activeIcon` | `activeIcon` | `selectedIcon` | string | 用 fallback 文案（复用 `icon`） | `cu-promo-bottom-bar` |
