<!-- 本文件由 `docs/04-测试与验收/实测记录/_promo_props_md.mjs` 从 `docs/05-运维与发布/大促-组件元数据.json` 生成，勿手改。 -->

# ColorUI-Promo-X Props 汇总

共 26 件，节顺序与 JSON 的 `components` 数组一致。`cu-promo-idol-beans` 状态为推二期，本轮不提供实现，契约以本表为准（恢复时按此表复产）。

## `cu-promo-price`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `value` | Number | `0` | 现价；负数按 0 处理 |
| `symbol` | String | `'¥'` | 货币符号；空串不渲染 |
| `decimals` | Number | `-1` | `-1` 自动；0 / 1 / 2 固定 |
| `thousands` | Boolean | `false` | 整数段千分位 |
| `linePrice` | Number | `0` | 划线价；`<= 0` 不渲染 |
| `size` | String | `'normal'` | `small` / `normal` / `large` |
| `color` | String | `''` | 空串走 token；非空只作用于数字与符号 |
| `bold` | Boolean | `false` | 加粗 |

### Events

（无）

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整块替换 |

## `cu-promo-tag`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `type` | String | `'red'` | 只允许 `red` / `line` / `gradient` / `light` / `pink` / `gray` |
| `text` | String | `''` | 标签文案；空串时仍渲染插槽兜底 |
| `plain` | Boolean | `false` | 透明底 + 1rpx 描边 |
| `size` | String | `'normal'` | `small` / `normal` |

### Events

（无）

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 文案替换 |

## `cu-promo-show-more`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `text` | String | `'查看更多'` | 文案 |
| `mode` | String | `'more'` | `more` / `less`；未知值回退 `more` 并 `cuWarn` |
| `loading` | Boolean | `false` | 显示 `···`，不触发事件 |
| `noMore` | Boolean | `false` | 显示 `没有更多了`，不触发事件 |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `action` | type, item, index | 点击更多或收起时触发，type 为 more / less |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 文案替换 |

## `cu-promo-cart`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `count` | Number | `0` | 0 不显示徽标；1–99 显示数字；≥100 显示 `99+` |
| `total` | Number | `0` | 合计金额；`<= 0` 不显示 |
| `type` | String | `'bar'` | `bar` / `icon`；未知值回退 `bar` 并 `cuWarn` |
| `color` | String | `''` | 空串走 token；非空作用于按钮底 |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `click` | item, index | 点击购物车条时触发 |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整块替换 |

## `cu-promo-product`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `type` | String | `'normal-1'` | 档位；允许值 = R0-8「首轮做」列勾选的 6 个 `type` 字符串；未列出的值 → `cuWarn` 一次并落 `normal-1` |
| `col` | Number | `2` | 1 / 2 / 3；其它值 → `2`（不告警） |
| `scrollX` | Boolean | `false` | `true` → 行容器换 `<scroll-view scroll-x="true">`；同时强制 `nameRow=1`、`descRow=1`，卡片固定 `300rpx` 宽，滚动区高 = `imageHeight + 180` rpx |
| `nameRow` | Number | `2` | 名称行数；`0` = 不截断；`>0` = `promoClip(name, nameRow * 14)` |
| `descRow` | Number | `1` | 同上，作用于 `desc` |
| `showTag` | Boolean | `true` | `false` → 标签节点不渲染 |
| `showPrice` | Boolean | `true` | `false` → 整块价格不渲染 |
| `showLinePrice` | Boolean | `true` | 划线价取值 `<= 0` 时仍不渲染 |
| `showCart` | Boolean | `true` | 加购按钮；`false` → 不渲染按钮、不发明事件 |
| `imageWidth` | Number | `0` | `0` = 图片区宽 100%；`>0` = 固定 rpx 宽 |
| `imageHeight` | Number | `300` | 图片区高（rpx） |
| `cardBg` | String | `''` | 空串走 token；非空作卡片底色（仅 `background-color`） |
| `layout` | String | `'card'` | `card` / `idol`；其它值 → `card` + `cuWarn` 一次 |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `click` | item, index | 点击整卡时触发 |
| `action` | type, item, index | 点击加购按钮时触发，type 为 addCart |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整块列表替换 |
| `image` | 图片区 |
| `tag` | 标签区 |
| `action` | 加购按钮区 |
| `price` | 价格区 |

## `cu-promo-product-advance`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `status` | String | `'reserve'` | `reserve` / `presale` / `preview`；其它值 → `reserve` + `cuWarn` 一次 |
| `deposit` | Number | `0` | 定金（元）；`<= 0` 或 `status='preview'` 不渲染定金行 |
| `startTime` | Number | `0` | 开售时间，**毫秒时间戳**；`0` 不渲染倒计时 |
| `buttonText` | String | `''` | 空串走状态默认文案（见下） |
| `col` | Number | `2` | 1 / 2 / 3；其它值 → `2` |
| `nameRow` | Number | `2` | 同 R2-1 |
| `descRow` | Number | `1` | 同 R2-1 |
| `imageWidth` | Number | `0` | 同 R2-1 |
| `imageHeight` | Number | `300` | 同 R2-1 |
| `showTag` | Boolean | `true` | 同 R2-1 |
| `showPrice` | Boolean | `true` | 同 R2-1 |
| `showLinePrice` | Boolean | `true` | 同 R2-1 |
| `cardBg` | String | `''` | 同 R2-1 |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `click` | item, index | 点击整卡时触发 |
| `action` | type, item, index | 点击按钮时触发，type 等于当前 status |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整块列表替换 |
| `image` | 图片区 |
| `tag` | 标签区 |
| `price` | 价格区 |
| `action` | 按钮区 |

## `cu-promo-product-limit`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `progress` | Number | `0` | 进度百分比；`<=0` 时若 `total > 0` 用 `remain / total * 100`；最终钳位 0–100 |
| `remain` | Number | `0` | 剩余件数；仅参与 `progress` 计算与 `stockText` 兜底，不单独渲染 |
| `total` | Number | `0` | 总件数；`<=0` 不参与计算 |
| `endTime` | Number | `0` | 结束时间，毫秒时间戳；`0` 不渲染倒计时、不进入已结束态 |
| `stockText` | String | `''` | 空串且 `remain > 0` → 显示 `剩余 {remain} 件`；否则原文 |
| `col` | Number | `2` | 1 / 2 / 3；其它 → `2` |
| `nameRow` | Number | `2` | 同 R2-1 |
| `descRow` | Number | `1` | 同 R2-1 |
| `imageWidth` | Number | `0` | 同 R2-1 |
| `imageHeight` | Number | `300` | 同 R2-1 |
| `showTag` | Boolean | `true` | 同 R2-1 |
| `showPrice` | Boolean | `true` | 同 R2-1 |
| `showLinePrice` | Boolean | `true` | 同 R2-1 |
| `cardBg` | String | `''` | 同 R2-1 |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `click` | item, index | 点击整卡时触发 |
| `action` | type, item, index | 未结束时点击加购按钮，type 为 addCart |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整块列表替换 |
| `image` | 图片区 |
| `tag` | 标签区 |
| `price` | 价格区 |
| `progress` | 进度条整行 |
| `action` | 按钮区 |

## `cu-promo-rank`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `type` | String | `'normal-1'` | 档位；允许值 = R0-8 勾选的 3 个；未列出 → `cuWarn` + `normal-1` |
| `showProduct` | Boolean | `true` | `false` → 不渲染价格 / 划线价 / 标签，只留名次 + 图 + 名称 + 描述 |
| `col` | Number | `1` | 1 / 2；其它 → `1`（榜单默认单列） |
| `nameRow` | Number | `2` | 同 R2-1 |
| `descRow` | Number | `1` | 同 R2-1 |
| `imageWidth` | Number | `0` | `0` → `160rpx`；`>0` 原文 |
| `imageHeight` | Number | `200` | 图片高（rpx） |
| `medalColor` | String | `''` | 非空 → 1/2/3 名徽标统一用该色；空串 → 金 / 银 / 铜 token |
| `showTag` | Boolean | `true` | `false` → 标签不渲染 |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `click` | item, index | 点击整卡时触发 |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整块列表替换 |
| `medal` | 名次徽标，每项重复 |

## `cu-promo-shop`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `type` | String | `'normal-1'` | 档位；允许值 = `normal-1`～`normal-6`、`feed-1`、`lbs`、`left`；未列出 → `cuWarn` + `normal-1` |
| `showEnter` | Boolean | `true` | `false` → 不渲染「进店」按钮、不发 `action` |
| `col` | Number | `2` | 1 / 2；其它 → `2` |
| `nameRow` | Number | `1` | 店名截断行数；`0` = 不截断；按 `nameRow * 14` 字符截断 |
| `logoSize` | Number | `96` | Logo 边长（rpx） |
| `showTag` | Boolean | `true` | `false` → 标签不渲染 |
| `cardBg` | String | `''` | 空串走 token；非空作卡片底色 |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `click` | item, index | 点击整卡时触发 |
| `action` | type, item, index | 点击进店按钮时触发，type 为 enter |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整块列表替换 |
| `logo` | Logo 节点，每项重复 |
| `action` | 进店按钮 |

## `cu-promo-live`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `col` | Number | `2` | 1 / 2 / 3；其它 → `2` |
| `showGoods` | Boolean | `true` | `false` → 商品缩略条不渲染、不发 `goods` |
| `coverHeight` | Number | `360` | 封面高（rpx） |
| `titleRow` | Number | `1` | 标题截断行数；`0` = 不截断；按 `titleRow * 14` 字符截断 |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `click` | item, index | 点击整卡时触发 |
| `action` | type, item, index | 点击封面或商品条时触发，type 为 play / goods |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整块列表替换 |
| `cover` | 封面节点 |

## `cu-promo-video`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `col` | Number | `1` | 1 / 2；其它 → `1` |
| `showProduct` | Boolean | `true` | `false` → 商品条不渲染、不发 `product` |
| `coverHeight` | Number | `420` | 封面高（rpx） |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `click` | item, index | 点击整卡时触发 |
| `action` | type, item, index | 点击封面或商品条时触发，type 为 play / product |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整块列表替换 |
| `cover` | 封面节点 |
| `product` | 商品条 |

## `cu-promo-hall`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `type` | String | `'normal-1'` | 档位；首轮仅交付 `normal-1`，其余值 → `cuWarn` 一次并落 `normal-1` |
| `col` | Number | `3` | 楼中楼商品格的列数；1 / 2 / 3；其它值 → `3`（不告警） |
| `itemWidth` | Number | `0` | 楼层封面宽（rpx）；`0` = 随容器（`col=1` 时 100%，`left-1` 时按左栏宽） |
| `itemHeight` | Number | `200` | 楼层封面高（rpx）；`0` → `200` |
| `title` | String | `''` | 组件级楼层头标题；空串 → 头部整块不渲染 |
| `subtitle` | String | `''` | 组件级副标题；`title` 为空时即使非空也不渲染 |
| `moreText` | String | `''` | 头部右侧「更多」文案；空串不渲染；点击只发 `click`，载荷 `{ item: {}, index: -1 }` |
| `bgColor` | String | `''` | 每条楼层卡的底色（只写 `background-color`）；空串走 token |
| `leftSpan` | Number | `1` | 左侧封面占的列数；1 / 2；只在 `type = 'left-1'` 生效，其它档不消费、不告警 |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `click` | item, index | 点击楼层卡时触发；头部更多固定 index 为 -1 |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整个组件替换 |
| `title` | 头部标题文本 |
| `item` | 楼中楼网格，每楼层重复 |

## `cu-promo-floor-tab`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `type` | String | `'base'` | `base` / `complex`；其它值 → `base` + `cuWarn` 一次 |
| `active` | Number | `0` | 当前激活下标；越界 → `0`（不告警）；组件内部镜像该值，点击后内部立即更新并上抛 `change` |
| `scroll` | Boolean | `false` | `true` → 外层换横滑 `scroll-view`；`false` 但 `items.length > 5` 时仍换横滑（参考实现 `tab/index.vue:101` 同口径） |
| `showLine` | Boolean | `true` | `true` → 相邻项之间画 1rpx 分隔线；`complex` 下不画（参考实现 `splitline` 条件同） |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `click` | item, index | 每次点击都触发 |
| `change` | value, index | 激活项变化时触发，value 为该 Tab 的 name |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整个组件替换 |
| `icon` | 每项图标区，逐项重复 |

## `cu-promo-anchor-nav`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `direction` | String | `'horizontal'` | `horizontal` / `vertical`；其它值 → `horizontal` + `cuWarn` 一次 |
| `active` | Number | `0` | 当前激活下标；越界 → `0`；内部镜像，点击后更新并上抛 `change` |
| `stickyTop` | Number | `0` | 吸顶后距视口顶部的距离（**px**，进样式时 ×2 → rpx）；跳转时也用它做视口偏移 |
| `offsetTop` | Number | `0` | 触发吸顶的滚动阈值（**px**）；`scrollTop >= offsetTop` 即吸顶 |
| `scrollAnimate` | Boolean | `true` | 跳转动画：`true` → `pageScrollTo` 的 `duration: 300`；`false` → `0` |
| `expanded` | Boolean | `false` | 横向超出时是否展开两行；`true` 时占位高度按两行算 |
| `scrollTop` | Number | `0` | 宿主传入的页面当前滚动量（**px**，原样用，不 ×2）；用于吸顶判定与跳转基准。本仓零 `onPageScroll`，宿主必须从根 `scroll-view` 的 `@scroll` 取 `e.detail.scrollTop` 传入（方案 §6.2 回填项） |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `change` | value, index | 点击锚点时触发，value 为该项 name |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整个组件替换 |

## `cu-promo-bottom-bar`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `active` | Number | `0` | 当前激活下标；越界 → `0`；内部镜像，点击后更新 |
| `bgColor` | String | `''` | 条底色；空串走 token |
| `safeArea` | Boolean | `true` | `true` → 条底部追加安全区占位块；`false` → 不渲染 |
| `showBackTop` | Boolean | `true` | 是否允许回顶按钮；`false` → 按钮永不渲染 |
| `scrollTop` | Number | `0` | 宿主传入的页面滚动量（**px**）；与 `backTopThreshold` 比较决定按钮显隐（方案 §6.2 回填项） |
| `backTopThreshold` | Number | `400` | 回顶按钮显隐阈值（**px**）；`scrollTop > backTopThreshold` 才显示（同 `cu-back-top.uvue:45-50` 的 `>` 口径） |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `click` | item, index | 点击导航项时触发 |
| `backTop` | 无 | 点击回顶并滚动后触发，无载荷 |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整个组件替换 |
| `icon` | 每项图标区，逐项重复 |

## `cu-promo-arc-swiper`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `arcAngle` | Number | `0` | 相邻卡片的旋转角（度）；`0` = 平面横排；非 0 clamp 到 `-45..45`；正值顺时针 |
| `itemWidth` | Number | `300` | 卡宽（rpx）；`<= 0` → `300` |
| `itemHeight` | Number | `400` | 卡高（rpx）；`<= 0` → `400` |
| `spacing` | Number | `24` | 相邻卡的水平间距（rpx）；可为负（重叠）；`0` 照用 |
| `activeIndex` | Number | `0` | 当前卡下标；越界 clamp 到 `0..length-1`；内部镜像，滑动后上抛 `change` |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `change` | value, index | 激活卡变化时触发 |
| `click` | item, index | 点击当前激活卡时触发 |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整个组件替换 |
| `item` | 每张卡内容，逐卡重复 |

## `cu-promo-follow-swipe`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `tabs` | Array | `[]` | 顶部/左侧标签文本数组；元素按 `'' + v` 转字符串；与 `items` **等长**才联动（见下） |
| `direction` | String | `'horizontal'` | `horizontal` / `vertical`；其它值 → `horizontal` + `cuWarn` 一次 |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `change` | value, index | 标签或内容滚动到新项时触发 |
| `click` | item, index | 点击内容项时触发 |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整个组件替换 |

## `cu-promo-capsule-words`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `words` | Array | `[]` | 词条数组（字符串）；元素 `'' + v` 转换；空串元素不渲染 |
| `lines` | Number | `2` | 1 / 2；其它值 → `2` + `cuWarn` 一次 |
| `showRefresh` | Boolean | `true` | 只在 `lines == 2` 生效；`false` 不渲染换一批 |
| `max` | Number | `0` | 最多显示条数；`0` = 单行全显示 / 双行 12 条；`< 0` 按 `0`；超过可用条数按可用条数 |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `change` | value, index | 点击词条时触发，value 为原文 |
| `action` | type, item, index | 点击换一批时触发，type 为 refresh |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整个组件替换 |

## `cu-promo-coupon`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `value` | Number | `0` | 面额；按整数档渲染（`promoMoney(value, 0, false)`），负数按 0 |
| `threshold` | Number | `0` | 使用门槛；`<= 0` → 文案 `无门槛`，否则 `满 {threshold} 元可用`（整数档） |
| `scope` | String | `''` | 使用范围；空串不渲染该行 |
| `validTime` | String | `''` | 有效期原文；空串不渲染该行 |
| `status` | String | `'available'` | 只允许 `available` / `used` / `expired`；其它值 → `available` + `cuWarn` 一次 |
| `skin` | String | `'red'` | 只允许 `red` / `gold` / `gray`；其它值 → `red` + `cuWarn` 一次 |
| `buttonText` | String | `''` | 非空覆盖按钮文案；空串按状态取默认 |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `action` | type, item, index | 点击按钮时触发，type 为 claim / use |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整卡替换 |
| `value` | 面额与门槛区 |
| `action` | 按钮区 |

## `cu-promo-subsidy-coupon`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `platformAmount` | Number | `0` | 平台补贴金额；`<= 0` → 平台段整段不渲染 |
| `memberAmount` | Number | `0` | 会员补贴金额；`<= 0` → 会员段整段不渲染 |
| `threshold` | Number | `0` | 门槛；语义同 R4-1 |
| `validTime` | String | `''` | 有效期原文；空串不渲染 |
| `claimed` | Boolean | `false` | 已领取；`true` 时按钮文案 `已领取` 且点击不发事件 |
| `buttonText` | String | `''` | 非空覆盖按钮文案；空串按 `claimed` 取默认 |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `action` | type, item, index | 点击领取按钮时触发，type 为 claim |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整卡替换 |
| `platform` | 平台段内容 |
| `member` | 会员段内容 |

## `cu-promo-share-coupon`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `needCount` | Number | `0` | 成团所需人数；`<= 0` → 进度行整行不渲染，也不判满员 |
| `joinedCount` | Number | `0` | 已参与人数；小于 0 按 0 |
| `avatars` | Array | `[]` | 已参与者头像 URL；只渲染前 3 个；空数组不渲染头像行 |
| `status` | String | `'available'` | 只允许 `available` / `used` / `expired`；其它值 → `available` + `cuWarn` 一次 |
| `buttonText` | String | `''` | 仅 `available` 档可覆盖按钮文案；空串默认 `分享领券` |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `action` | type, item, index | 点击分享按钮时触发，type 为 share |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整卡替换 |
| `avatars` | 头像行内容 |

## `cu-promo-star-brand`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `col` | Number | `2` | 行数；只允许 1 / 2 / 3，其它值 → `2` + `cuWarn` 一次 |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `click` | item, index | 点击品牌卡时触发 |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整块列表替换 |
| `item` | 每格内容，逐格重复 |

## `cu-promo-task-list`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `buttonSize` | String | `'normal'` | `normal` / `small`；其它值 → `normal` + `cuWarn` 一次 |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `click` | item, index | 点击整行时触发 |
| `action` | type, item, index | 点击任务按钮时触发，type 为 task |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整块列表替换 |
| `item` | 单行替换 |
| `action` | 按钮区 |

## `cu-promo-heart-price`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `type` | String | `'bight'` | 只允许 `bight` / `line`；`broken` 按 `line` 处理且**不告警**（参考件旧名）；其它值 → `bight` + `cuWarn` 一次 |
| `size` | String | `'normal'` | 只允许 `small` / `normal` / `big`；其它值 → `normal` + `cuWarn` 一次 |
| `price` | Number | `0` | 中心价格；仅 `bight` 渲染；负数按 0 |
| `top` | Object | `{}` | 上排文案对象，键 `left` / `center` / `right`，值按字符串取；缺键 / 非字符串 → 空串 |
| `bottom` | Object | `{}` | 下排文案对象，键同上 |

### Events

（无）

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整卡替换 |
| `top-left` | 上排左角文案 |
| `top-center` | 上排中角文案 |
| `top-right` | 上排右角文案 |
| `bottom-left` | 下排左角文案 |
| `bottom-center` | 下排中角文案 |
| `bottom-right` | 下排右角文案 |

## `cu-promo-barrage`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `words` | Array | `[]` | 弹幕词；空串项过滤掉；过滤后为空 → 不渲染轨道、不起定时器 |
| `speed` | Number | `70` | 速度（px/s）；`<= 0` → 70 + `cuWarn` 一次 |
| `lines` | Number | `2` | 轨道数；取整后夹到 1–3；越界按夹值 + `cuWarn` 一次 |
| `loop` | Boolean | `true` | 是否循环；P0-7 不通过时本 prop 一律按 `false`（单次滚完即停）+ `cuWarn` 一次 |
| `itemBg` | String | `''` | 词胶囊底色；空串 → 透明底 + `1rpx` `$promo-border` 描边 |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `action` | type, item, index | 点击词条时触发，type 为 click |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整卡替换 |
| `item` | 单词胶囊 |

## `cu-promo-idol-beans`

### Props

| 名称 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `title` | String | `''` | 卡名（如「爱豆值」）；空串不渲染该行 |
| `value` | Number | `0` | 数值；按整数档渲染，负数按 0 |
| `unit` | String | `''` | 单位（如「点」）；空串不渲染 |
| `desc` | String | `''` | 一行说明；空串不渲染该行 |

### Events

| 事件 | 载荷 | 说明 |
| --- | --- | --- |
| `click` | item, index | 点击卡片时触发 |

### Slots

| 名称 | 说明 |
| --- | --- |
| `default` | 整卡替换 |
| `icon` | 徽标位 |
