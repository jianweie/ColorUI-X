# 电商数据字典

> **生成物口径**：本文件是 Shop 组件库字段的唯一真源，只能由 R0-C1 维护；R0-4 起 `scripts/shop-fields.mjs` 会把它字节复制到 `colorui-x/uni_modules/colorui-shop-x/FIELDS.md`，手改即缺陷。
> **统计（由 `docs/04-测试与验收/实测记录/Shop-2026-10-30/_dict_lint.mjs` 校验）**：实体 42（核心 15 + 轻量 27）｜嵌套类型 53｜枚举组 55｜唯一字段定义 677 行｜表格行 877 行（含嵌套点号展开）。
> **口径**：金额一律整数分、字段名 `*Fen`；ID 一律 `string`、字段名 `id` / `*Id`；时间一律 `string`，`*At` 字段单位「ISO 8601 带时区」；「必填」全为「是」（方案 §8.4 覆盖规则 4）；布尔字段用 `is*` / `has*` / `can*` 或状态形容词（如 §8.4 的 `favorited`）。
> **枚举**：本文件只引用方案 §8.5 的组名、不抄取值；中文映射在 `locale/*.uts`，Schema 的 `enum` 与 §8.5 逐值一致。
> **嵌套展开**：实体表中点号行（`items[].skuText`、`amounts.payableFen`）是只读展开，不重复计入「唯一字段定义」；字段定义以所属嵌套类型小节为准。

## 一、核心实体（15）

### ShopGoods
消费组件：goods-card、product-feed、scroll-row、sku（头部）、price-block
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 商品 ID，全局唯一 | `goods-88001` |
| `title` | `string` | 是 | — | — | 商品标题，建议不超过 60 字 | `有机山茶油 低温冷榨 一级压榨 500ml` |
| `subtitle` | `string` | 是 | — | — | 卖点一句话，可为空串 | `当季新油 顺丰包邮` |
| `imageUrl` | `string` | 是 | — | — | 封面图地址，1:1 或 3:4 | `https://picsum.photos/seed/goods-88001/300/300` |
| `images` | `string[]` | 是 | — | — | 轮播图，至少 1 张 | `["https://picsum.photos/seed/goods-88001/800/800"]` |
| `priceFen` | `number` | 是 | 分 | — | 售价，大于等于 0 的整数 | `12800` |
| `originPriceFen` | `number` | 是 | 分 | — | 划线价；0 表示不展示 | `15800` |
| `status` | `string` | 是 | — | `goods.status` | 售卖状态，决定卡片角标与按钮 | `on-sale` |
| `stock` | `number` | 是 | 件 | — | 可售库存，0 显示售罄 | `86` |
| `salesCount` | `number` | 是 | 件 | — | 已售数量 | `1204` |
| `rating` | `number` | 是 | 分 | — | 评分 0–5，一位小数 | `4.8` |
| `commentCount` | `number` | 是 | 条 | — | 评价数 | `356` |
| `tags` | `ShopTag[]` | 是 | — | `goods.tag.type` | 角标，最多 3 个 | `[{"text":"限时特惠","type":"promo"}]` |
| `promotions` | `ShopPromotion[]` | 是 | — | `goods.promotion.type` | 促销行，最多 3 条 | `[{"type":"coupon","text":"满 99 减 10"}]` |
| `shop` | `ShopShop` | 是 | — | — | 店铺信息 | `{"id":"shop-1001","name":"南山田舍旗舰店","logoUrl":"https://picsum.photos/seed/shop-1001/80/80"}` |
| `favorited` | `boolean` | 是 | — | — | 是否已收藏 | `false` |
| `deliveryFeeFen` | `number` | 是 | 分 | — | 运费，0 表示包邮 | `800` |
| `tags[].text` | `string` | 是 | — | — | 角标文案 | `限时特惠` |
| `tags[].type` | `string` | 是 | — | `goods.tag.type` | 角标类型 | `promo` |
| `promotions[].type` | `string` | 是 | — | `goods.promotion.type` | 促销类型 | `coupon` |
| `promotions[].text` | `string` | 是 | — | — | 促销文案 | `满 99 减 10` |
| `promotions[].amountFen` | `number` | 是 | 分 | — | 直降 / 满减金额；无金额时为 0 | `1000` |
| `promotions[].thresholdFen` | `number` | 是 | 分 | — | 满减门槛；0 表示无门槛 | `9900` |
| `shop.id` | `string` | 是 | — | — | 店铺 ID | `shop-1001` |
| `shop.name` | `string` | 是 | — | — | 店铺名称 | `南山田舍旗舰店` |
| `shop.logoUrl` | `string` | 是 | — | — | 店铺头像 | `https://picsum.photos/seed/shop-1001/80/80` |

### ShopSku
消费组件：sku
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | SKU ID，全局唯一 | `sku-88001-2` |
| `goodsId` | `string` | 是 | — | — | 所属商品 ID | `goods-88001` |
| `priceFen` | `number` | 是 | 分 | — | 当前 SKU 售价 | `12800` |
| `originPriceFen` | `number` | 是 | 分 | — | 划线价；0 不展示 | `15800` |
| `stock` | `number` | 是 | 件 | — | 当前 SKU 库存 | `86` |
| `imageUrl` | `string` | 是 | — | — | 当前 SKU 图片 | `https://picsum.photos/seed/sku-88001-2/300/300` |
| `groups` | `ShopSkuGroup[]` | 是 | — | — | 规格组（颜色 / 容量等） | `[]` |
| `items` | `ShopSkuItem[]` | 是 | — | — | 规格组合矩阵 | `[]` |
| `groups[].id` | `string` | 是 | — | — | 规格组 ID | `group-color` |
| `groups[].name` | `string` | 是 | — | — | 规格组名称 | `颜色` |
| `groups[].values` | `ShopSkuValue[]` | 是 | — | — | 规格值 | `[]` |
| `items[].id` | `string` | 是 | — | — | SKU ID | `sku-88001-2` |
| `items[].groupId` | `string` | 是 | — | — | 所属规格组 ID | `group-color` |
| `items[].valueIds` | `string[]` | 是 | — | — | 组合命中的规格值 ID | `["value-green","value-500"]` |
| `items[].stock` | `number` | 是 | 件 | — | 该组合库存 | `12` |
| `items[].priceFen` | `number` | 是 | 分 | — | 该组合售价 | `12800` |
| `items[].imageUrl` | `string` | 是 | — | — | 该组合图片 | `` |
| `items[].isDisabled` | `boolean` | 是 | — | — | 是否不可选 | `false` |

### ShopCart
消费组件：cart-item、cart-bar ×3、settle-bar、detail-action-bar
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 购物车 ID | `cart-1001` |
| `items` | `ShopCartItem[]` | 是 | — | — | 购物车行 | `[]` |
| `totalCount` | `number` | 是 | 件 | — | 全部商品件数 | `3` |
| `checkedCount` | `number` | 是 | 件 | — | 已勾选件数 | `2` |
| `checkedFen` | `number` | 是 | 分 | — | 已勾选商品金额 | `25600` |
| `allChecked` | `boolean` | 是 | — | — | 是否全选 | `false` |
| `invalidCount` | `number` | 是 | 件 | — | 失效行数量 | `0` |
| `items[].id` | `string` | 是 | — | — | 购物车行 ID | `cart-item-1` |
| `items[].goodsId` | `string` | 是 | — | — | 商品 ID | `goods-88001` |
| `items[].skuId` | `string` | 是 | — | — | SKU ID | `sku-88001-2` |
| `items[].title` | `string` | 是 | — | — | 商品标题 | `有机山茶油 500ml` |
| `items[].imageUrl` | `string` | 是 | — | — | 商品图 | `https://picsum.photos/seed/goods-88001/200/200` |
| `items[].skuText` | `string` | 是 | — | — | 规格文案 | `墨绿 / 500ml` |
| `items[].priceFen` | `number` | 是 | 分 | — | 单价 | `12800` |
| `items[].originPriceFen` | `number` | 是 | 分 | — | 划线价；0 不展示 | `15800` |
| `items[].quantity` | `number` | 是 | 件 | — | 购买数量，≥ 1 | `2` |
| `items[].stock` | `number` | 是 | 件 | — | 可售库存 | `86` |
| `items[].isChecked` | `boolean` | 是 | — | — | 是否勾选 | `true` |
| `items[].isInvalid` | `boolean` | 是 | — | — | 是否失效 | `false` |
| `items[].invalidReason` | `string` | 是 | — | — | 失效原因；有效时为空串 | `` |
| `items[].shopId` | `string` | 是 | — | — | 店铺 ID | `shop-1001` |
| `items[].shopName` | `string` | 是 | — | — | 店铺名称 | `南山田舍旗舰店` |
| `items[].promotionText` | `string` | 是 | — | — | 凑单提示；空串不展示 | `再买 20 元减 10 元` |

### ShopOrder
消费组件：order-card、order-detail-header、order-progress、order-cancel-panel、order-remark、receipt-card
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 订单 ID | `1927364500123456789` |
| `orderNo` | `string` | 是 | — | — | 订单号，展示用 | `SO2026102800012345` |
| `status` | `string` | 是 | — | `order.status` | 订单状态，决定状态色与动作 | `pending-receipt` |
| `statusText` | `string` | 是 | — | — | 宿主覆盖状态文案；空串用内置词条 | `` |
| `shop` | `ShopShop` | 是 | — | — | 店铺信息 | `{"id":"shop-1001","name":"南山田舍旗舰店","logoUrl":"https://picsum.photos/seed/shop-1001/80/80"}` |
| `items` | `ShopOrderItem[]` | 是 | — | — | 订单商品行 | `[]` |
| `amounts` | `ShopOrderAmounts` | 是 | — | — | 金额明细 | `{}` |
| `address` | `ShopAddress` | 是 | — | — | 收货地址 | `{}` |
| `payment` | `ShopOrderPayment` | 是 | — | — | 支付信息 | `{}` |
| `delivery` | `ShopOrderDelivery` | 是 | — | — | 配送信息 | `{}` |
| `invoice` | `ShopOrderInvoice` | 是 | — | — | 发票信息 | `{}` |
| `actions` | `ShopOrderAction[]` | 是 | — | `order.action` | 底部动作按钮 | `[]` |
| `remark` | `string` | 是 | — | — | 订单备注 | `放门口快递柜，别打电话` |
| `afterSaleId` | `string` | 是 | — | — | 关联售后单 ID；空串表示无 | `` |
| `afterSaleDeadline` | `string` | 是 | ISO 8601 带时区 | — | 售后截止时间 | `2026-11-12T23:59:59+08:00` |
| `countdownMs` | `number` | 是 | 毫秒 | — | 待付款倒计时；0 不显示 | `0` |
| `createdAt` | `string` | 是 | ISO 8601 带时区 | — | 下单时间 | `2026-10-28T10:11:02+08:00` |
| `paidAt` | `string` | 是 | ISO 8601 带时区 | — | 支付时间；未支付为空串 | `2026-10-28T10:12:33+08:00` |
| `shippedAt` | `string` | 是 | ISO 8601 带时区 | — | 发货时间；未发货为空串 | `2026-10-29T09:30:00+08:00` |
| `finishedAt` | `string` | 是 | ISO 8601 带时区 | — | 完成时间；未完成为空串 | `` |
| `closedAt` | `string` | 是 | ISO 8601 带时区 | — | 关闭时间；未关闭为空串 | `` |
| `shop.id` | `string` | 是 | — | — | 店铺 ID | `shop-1001` |
| `shop.name` | `string` | 是 | — | — | 店铺名称 | `南山田舍旗舰店` |
| `shop.logoUrl` | `string` | 是 | — | — | 店铺头像 | `https://picsum.photos/seed/shop-1001/80/80` |
| `items[].id` | `string` | 是 | — | — | 订单行 ID | `1927364500123456790` |
| `items[].goodsId` | `string` | 是 | — | — | 商品 ID | `goods-88001` |
| `items[].skuId` | `string` | 是 | — | — | SKU ID | `sku-88001-2` |
| `items[].title` | `string` | 是 | — | — | 商品标题 | `有机山茶油 500ml` |
| `items[].imageUrl` | `string` | 是 | — | — | 商品图 | `https://picsum.photos/seed/goods-88001/200/200` |
| `items[].skuText` | `string` | 是 | — | — | 规格文案 | `墨绿 / 500ml` |
| `items[].priceFen` | `number` | 是 | 分 | — | 成交单价 | `12800` |
| `items[].quantity` | `number` | 是 | 件 | — | 购买数量，≥ 1 | `2` |
| `items[].refundStatus` | `string` | 是 | — | — | 行级退款状态文案；空串表示无售后 | `` |
| `items[].isReviewed` | `boolean` | 是 | — | — | 该行是否已评价 | `false` |
| `items[].afterSaleId` | `string` | 是 | — | — | 关联售后单 ID；空串表示无 | `` |
| `amounts.goodsFen` | `number` | 是 | 分 | — | 商品总额 | `29200` |
| `amounts.freightFen` | `number` | 是 | 分 | — | 运费 | `800` |
| `amounts.discountFen` | `number` | 是 | 分 | — | 优惠总额 | `2000` |
| `amounts.couponFen` | `number` | 是 | 分 | — | 优惠券抵扣 | `1000` |
| `amounts.pointsFen` | `number` | 是 | 分 | — | 积分抵扣 | `1000` |
| `amounts.taxFen` | `number` | 是 | 分 | — | 税费 | `0` |
| `amounts.payableFen` | `number` | 是 | 分 | — | 应付 = 商品 + 运费 − 优惠 | `28000` |
| `amounts.paidFen` | `number` | 是 | 分 | — | 实付金额；未支付为 0 | `28000` |
| `amounts.refundedFen` | `number` | 是 | 分 | — | 已退金额 | `0` |
| `payment.method` | `string` | 是 | — | `order.payment.method` | 支付方式 | `wechat` |
| `payment.amountFen` | `number` | 是 | 分 | — | 支付金额 | `28000` |
| `payment.paidAt` | `string` | 是 | ISO 8601 带时区 | — | 支付时间；未支付为空串 | `2026-10-28T10:12:33+08:00` |
| `payment.transactionNo` | `string` | 是 | — | — | 渠道流水号；未支付为空串 | `` |
| `delivery.type` | `string` | 是 | — | `delivery.type` | 配送方式 | `express` |
| `delivery.feeFen` | `number` | 是 | 分 | — | 运费 | `800` |
| `delivery.carrierName` | `string` | 是 | — | — | 承运商名称；未发货为空串 | `顺丰速运` |
| `delivery.trackingNo` | `string` | 是 | — | — | 运单号；未发货为空串 | `SF1234567890123` |
| `delivery.estimatedAt` | `string` | 是 | ISO 8601 带时区 | — | 预计送达时间；未估算为空串 | `2026-10-31T18:00:00+08:00` |
| `invoice.type` | `string` | 是 | — | `invoice.type` | 发票类型 | `normal` |
| `invoice.titleType` | `string` | 是 | — | `invoice.title-type` | 抬头类型 | `company` |
| `invoice.title` | `string` | 是 | — | — | 发票抬头 | `怀化南山田舍科技有限公司` |
| `invoice.taxNo` | `string` | 是 | — | — | 税号；个人抬头为空串 | `91431200MA4L000000` |
| `invoice.status` | `string` | 是 | — | `invoice.status` | 开票状态 | `issued` |
| `invoice.amountFen` | `number` | 是 | 分 | — | 开票金额 | `28000` |
| `actions[].code` | `string` | 是 | — | `order.action` | 动作 code | `confirm-receipt` |
| `actions[].text` | `string` | 是 | — | — | 按钮文案 | `确认收货` |
| `actions[].isPrimary` | `boolean` | 是 | — | — | 是否主按钮 | `true` |
| `actions[].isDisabled` | `boolean` | 是 | — | — | 是否置灰 | `false` |

### ShopAfterSale
消费组件：售后 7 件（after-sale-dispute 另有 ShopDispute）
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 售后单 ID | `after-5001` |
| `afterSaleNo` | `string` | 是 | — | — | 售后单号，展示用 | `AS202610300001` |
| `orderId` | `string` | 是 | — | — | 关联订单 ID | `1927364500123456789` |
| `orderItemIds` | `string[]` | 是 | — | — | 申请售后的订单行 ID 列表 | `["1927364500123456790"]` |
| `type` | `string` | 是 | — | `after-sale.type` | 售后类型 | `refund-only` |
| `status` | `string` | 是 | — | `after-sale.status` | 售后状态 | `pending` |
| `reasonCode` | `string` | 是 | — | `after-sale.reason` | 售后原因 | `quality` |
| `description` | `string` | 是 | — | — | 问题描述，不少于 5 字 | `外包装破损，瓶身有裂纹` |
| `evidenceUrls` | `string[]` | 是 | — | — | 凭证图片地址 | `[]` |
| `refundFen` | `number` | 是 | 分 | — | 申请退款金额 | `12800` |
| `contactPhone` | `string` | 是 | — | — | 联系电话，展示时脱敏 | `138****6688` |
| `items` | `ShopAfterSaleItem[]` | 是 | — | — | 售后商品行 | `[]` |
| `amounts` | `ShopAfterSaleAmounts` | 是 | — | — | 退款金额明细 | `{}` |
| `steps` | `ShopAfterSaleNode[]` | 是 | — | — | 进度节点 | `[]` |
| `returnLogistics` | `ShopReturnLogistics` | 是 | — | — | 退货物流 | `{}` |
| `createdAt` | `string` | 是 | ISO 8601 带时区 | — | 申请时间 | `2026-10-30T09:00:00+08:00` |
| `updatedAt` | `string` | 是 | ISO 8601 带时区 | — | 最后更新时间 | `2026-10-30T09:00:00+08:00` |
| `items[].orderItemId` | `string` | 是 | — | — | 订单行 ID | `1927364500123456790` |
| `items[].goodsId` | `string` | 是 | — | — | 商品 ID | `goods-88001` |
| `items[].title` | `string` | 是 | — | — | 商品标题 | `有机山茶油 500ml` |
| `items[].imageUrl` | `string` | 是 | — | — | 商品图 | `https://picsum.photos/seed/goods-88001/200/200` |
| `items[].skuText` | `string` | 是 | — | — | 规格文案 | `墨绿 / 500ml` |
| `items[].priceFen` | `number` | 是 | 分 | — | 成交单价 | `12800` |
| `items[].quantity` | `number` | 是 | 件 | — | 售后数量 | `1` |
| `items[].refundFen` | `number` | 是 | 分 | — | 本行申请退款金额 | `12800` |
| `amounts.goodsFen` | `number` | 是 | 分 | — | 商品金额 | `12800` |
| `amounts.freightFen` | `number` | 是 | 分 | — | 运费 | `800` |
| `amounts.discountFen` | `number` | 是 | 分 | — | 优惠分摊 | `1000` |
| `amounts.refundedFen` | `number` | 是 | 分 | — | 已退金额 | `0` |
| `amounts.refundableFen` | `number` | 是 | 分 | — | 本次可退 | `12600` |
| `amounts.actualFen` | `number` | 是 | 分 | — | 实退金额 | `12600` |
| `steps[].code` | `string` | 是 | — | — | 节点 code | `pending` |
| `steps[].title` | `string` | 是 | — | — | 节点标题 | `待审核` |
| `steps[].text` | `string` | 是 | — | — | 节点说明；空串不展示 | `商家将在 48 小时内处理` |
| `steps[].createdAt` | `string` | 是 | ISO 8601 带时区 | — | 节点时间 | `2026-10-30T09:00:00+08:00` |

### ShopAddress
消费组件：address、address-edit、address-list、receive-invoice-*、delivery-range
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 地址 ID | `addr-2001` |
| `name` | `string` | 是 | — | — | 收货人姓名（可脱敏） | `刘**` |
| `phone` | `string` | 是 | — | — | 手机号（可脱敏） | `138****6688` |
| `province` | `string` | 是 | — | — | 省 | `湖南省` |
| `city` | `string` | 是 | — | — | 市 | `怀化市` |
| `district` | `string` | 是 | — | — | 区 / 县 | `鹤城区` |
| `street` | `string` | 是 | — | — | 街道 | `迎丰街道` |
| `detail` | `string` | 是 | — | — | 详细地址 | `迎丰中路 88 号 3 栋 2 单元 601` |
| `regionIds` | `string[]` | 是 | — | — | 省市区街道编码，从粗到细 | `["430000","431200","431202","431202001"]` |
| `isDefault` | `boolean` | 是 | — | — | 是否默认地址（不写 default，见 §5.4 末条） | `false` |
| `tag` | `string` | 是 | — | `address.tag` | 地址标签 | `home` |

### ShopLogistics
消费组件：logistics-card、logistics-timeline、pickup-point
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 物流单 ID | `logi-7001` |
| `orderId` | `string` | 是 | — | — | 关联订单 ID | `1927364500123456789` |
| `carrierCode` | `string` | 是 | — | — | 承运商编码 | `SF` |
| `carrierName` | `string` | 是 | — | — | 承运商名称 | `顺丰速运` |
| `trackingNo` | `string` | 是 | — | — | 运单号 | `SF1234567890123` |
| `status` | `string` | 是 | — | `logistics.status` | 物流状态 | `in-transit` |
| `phone` | `string` | 是 | — | — | 承运商电话 | `95338` |
| `latestText` | `string` | 是 | — | — | 最新节点文案 | `快件已到达怀化转运中心` |
| `latestAt` | `string` | 是 | ISO 8601 带时区 | — | 最新节点时间 | `2026-10-30T18:00:00+08:00` |
| `nodes` | `ShopLogisticsNode[]` | 是 | — | — | 物流轨迹节点，按时间倒序 | `[]` |
| `nodes[].id` | `string` | 是 | — | — | 节点 ID | `node-7001-3` |
| `nodes[].status` | `string` | 是 | — | `logistics.status` | 节点状态 | `in-transit` |
| `nodes[].text` | `string` | 是 | — | — | 节点文案 | `快件已到达怀化转运中心` |
| `nodes[].address` | `string` | 是 | — | — | 节点地点；空串不展示 | `怀化市鹤城区` |
| `nodes[].createdAt` | `string` | 是 | ISO 8601 带时区 | — | 节点时间 | `2026-10-30T18:00:00+08:00` |

### ShopDelivery
消费组件：delivery ×4、delivery-appointment、pickup-point
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 配送方案 ID | `delivery-9001` |
| `orderId` | `string` | 是 | — | — | 关联订单 ID | `1927364500123456789` |
| `type` | `string` | 是 | — | `delivery.type` | 配送方式 | `express` |
| `feeFen` | `number` | 是 | 分 | — | 运费；0 表示免运费 | `800` |
| `estimatedAt` | `string` | 是 | ISO 8601 带时区 | — | 预计送达时间；空串表示未估算 | `2026-10-30T18:00:00+08:00` |
| `addressId` | `string` | 是 | — | — | 配送地址 ID | `addr-2001` |
| `dates` | `ShopDeliveryDate[]` | 是 | — | — | 可选日期与时段 | `[]` |
| `dates[].date` | `string` | 是 | ISO 8601 日期 | — | 日期 | `2026-10-31` |
| `dates[].label` | `string` | 是 | — | — | 日期文案 | `明天` |
| `dates[].week` | `string` | 是 | — | — | 星期文案 | `周六` |
| `dates[].isDisabled` | `boolean` | 是 | — | — | 是否不可选 | `false` |
| `dates[].slots` | `ShopDeliverySlot[]` | 是 | — | — | 该日可选时段 | `[]` |

### ShopChat
消费组件：chat-window、chat-bubble、chat-input、conversation-list
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 会话数据 ID | `chat-3001` |
| `sessionId` | `string` | 是 | — | — | 会话 ID | `session-3001` |
| `serviceName` | `string` | 是 | — | — | 客服名称 | `南山田舍客服` |
| `messages` | `ShopChatMessage[]` | 是 | — | — | 消息列表，按时间升序 | `[]` |
| `hasMore` | `boolean` | 是 | — | — | 是否还有历史消息 | `false` |
| `unread` | `number` | 是 | 条 | — | 未读消息数 | `0` |
| `messages[].id` | `string` | 是 | — | — | 消息 ID | `msg-3001-8` |
| `messages[].type` | `string` | 是 | — | `chat.message.type` | 消息类型 | `text` |
| `messages[].direction` | `string` | 是 | — | `chat.message.direction` | 消息方向 | `in` |
| `messages[].status` | `string` | 是 | — | `chat.message.status` | 发送状态 | `sent` |
| `messages[].content` | `string` | 是 | — | — | 文本内容；非文本消息为空串 | `您好，请问有什么可以帮您` |
| `messages[].imageUrl` | `string` | 是 | — | — | 图片地址；仅图片消息 | `` |
| `messages[].goods` | `ShopGoods` | 是 | — | — | 商品卡数据；仅商品消息 | `{}` |
| `messages[].order` | `ShopOrder` | 是 | — | — | 订单卡数据；仅订单消息 | `{}` |
| `messages[].systemText` | `string` | 是 | — | — | 系统提示文案；仅系统消息 | `` |
| `messages[].createdAt` | `string` | 是 | ISO 8601 带时区 | — | 发送时间 | `2026-10-30T18:20:00+08:00` |
| `messages[].sender` | `ShopChatSender` | 是 | — | — | 发送人 | `{}` |

### ShopShopDetail
消费组件：shop-card
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 店铺 ID | `shop-1001` |
| `name` | `string` | 是 | — | — | 店铺名称 | `南山田舍旗舰店` |
| `logoUrl` | `string` | 是 | — | — | 店铺头像 | `https://picsum.photos/seed/shop-1001/80/80` |
| `coverUrl` | `string` | 是 | — | — | 店铺背景图；空串不渲染 | `https://picsum.photos/seed/shop-1001/750/300` |
| `description` | `string` | 是 | — | — | 店铺简介 | `湖南怀化山货直供` |
| `rating` | `number` | 是 | 分 | — | 店铺评分 0–5，一位小数 | `4.9` |
| `followers` | `number` | 是 | 人 | — | 粉丝数 | `12800` |
| `goodsCount` | `number` | 是 | 件 | — | 在售商品数 | `128` |
| `status` | `string` | 是 | — | `shop.status` | 营业状态 | `open` |
| `followed` | `boolean` | 是 | — | — | 是否已关注 | `false` |

### ShopReview
消费组件：review-summary、review-detail、review-form
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 评价 ID | `review-4001` |
| `goodsId` | `string` | 是 | — | — | 商品 ID | `goods-88001` |
| `orderItemId` | `string` | 是 | — | — | 关联订单行 ID | `1927364500123456790` |
| `userName` | `string` | 是 | — | — | 评价人昵称（匿名时脱敏） | `山**客` |
| `avatar` | `string` | 是 | — | — | 评价人头像 | `https://picsum.photos/seed/user-4001/80/80` |
| `score` | `number` | 是 | 分 | — | 评分 1–5 | `5` |
| `content` | `string` | 是 | — | — | 评价正文 | `油很香，包装仔细` |
| `images` | `string[]` | 是 | — | — | 评价图片，最多 9 张 | `[]` |
| `skuText` | `string` | 是 | — | — | 购买规格 | `500ml / 单瓶装` |
| `anonymous` | `boolean` | 是 | — | — | 是否匿名 | `false` |
| `status` | `string` | 是 | — | `review.status` | 审核状态 | `published` |
| `tags` | `ShopReviewTag[]` | 是 | — | `review.tag.type` | 评价标签 | `[]` |
| `appendContent` | `string` | 是 | — | — | 追评正文；空串表示无追评 | `` |
| `appendImages` | `string[]` | 是 | — | — | 追评图片 | `[]` |
| `appendAt` | `string` | 是 | ISO 8601 带时区 | — | 追评时间；空串表示无追评 | `` |
| `reply` | `string` | 是 | — | — | 商家回复；空串表示无回复 | `感谢支持，欢迎复购` |
| `replyAt` | `string` | 是 | ISO 8601 带时区 | — | 商家回复时间 | `2026-10-30T10:00:00+08:00` |
| `likeCount` | `number` | 是 | 次 | — | 点赞数 | `12` |
| `liked` | `boolean` | 是 | — | — | 当前用户是否已点赞 | `false` |
| `createdAt` | `string` | 是 | ISO 8601 带时区 | — | 评价时间 | `2026-10-29T20:30:00+08:00` |
| `tags[].text` | `string` | 是 | — | — | 标签文案 | `质量好` |
| `tags[].type` | `string` | 是 | — | `review.tag.type` | 标签类型 | `good` |
| `tags[].count` | `number` | 是 | 条 | — | 携带该标签的评价数 | `128` |

### ShopCheckout
消费组件：order-goods-preview、coupon-picker、points-row、delivery-tip、amount-summary
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 结算单 ID | `checkout-6001` |
| `type` | `string` | 是 | — | `checkout.type` | 结算类型 | `cart` |
| `items` | `ShopOrderItem[]` | 是 | — | — | 待结算商品行 | `[]` |
| `address` | `ShopAddress` | 是 | — | — | 收货地址 | `{}` |
| `delivery` | `ShopDelivery` | 是 | — | — | 配送方案 | `{}` |
| `selectedCouponId` | `string` | 是 | — | — | 选中的用户券 ID；空串表示不使用 | `uc-8001` |
| `pointsAvailable` | `number` | 是 | 分 | — | 可用积分 | `1200` |
| `pointsUsed` | `number` | 是 | 分 | — | 本次使用积分 | `0` |
| `deductFen` | `number` | 是 | 分 | — | 积分抵扣金额 | `0` |
| `amounts` | `ShopOrderAmounts` | 是 | — | — | 金额明细 | `{}` |
| `agreements` | `ShopAgreement[]` | 是 | — | — | 需勾选的协议 | `[]` |
| `invoice` | `ShopInvoiceSelection` | 是 | — | — | 开票选择 | `{}` |
| `remark` | `string` | 是 | — | — | 订单备注 | `` |
| `items[].id` | `string` | 是 | — | — | 订单行 ID | `1927364500123456790` |
| `items[].goodsId` | `string` | 是 | — | — | 商品 ID | `goods-88001` |
| `items[].skuId` | `string` | 是 | — | — | SKU ID | `sku-88001-2` |
| `items[].title` | `string` | 是 | — | — | 商品标题 | `有机山茶油 500ml` |
| `items[].imageUrl` | `string` | 是 | — | — | 商品图 | `https://picsum.photos/seed/goods-88001/200/200` |
| `items[].skuText` | `string` | 是 | — | — | 规格文案 | `墨绿 / 500ml` |
| `items[].priceFen` | `number` | 是 | 分 | — | 成交单价 | `12800` |
| `items[].quantity` | `number` | 是 | 件 | — | 购买数量，≥ 1 | `2` |
| `items[].refundStatus` | `string` | 是 | — | — | 行级退款状态文案；空串表示无售后 | `` |
| `items[].isReviewed` | `boolean` | 是 | — | — | 该行是否已评价 | `false` |
| `items[].afterSaleId` | `string` | 是 | — | — | 关联售后单 ID；空串表示无 | `` |
| `amounts.goodsFen` | `number` | 是 | 分 | — | 商品总额 | `29200` |
| `amounts.freightFen` | `number` | 是 | 分 | — | 运费 | `800` |
| `amounts.discountFen` | `number` | 是 | 分 | — | 优惠总额 | `2000` |
| `amounts.couponFen` | `number` | 是 | 分 | — | 优惠券抵扣 | `1000` |
| `amounts.pointsFen` | `number` | 是 | 分 | — | 积分抵扣 | `1000` |
| `amounts.taxFen` | `number` | 是 | 分 | — | 税费 | `0` |
| `amounts.payableFen` | `number` | 是 | 分 | — | 应付 = 商品 + 运费 − 优惠 | `28000` |
| `amounts.paidFen` | `number` | 是 | 分 | — | 实付金额；未支付为 0 | `28000` |
| `amounts.refundedFen` | `number` | 是 | 分 | — | 已退金额 | `0` |
| `invoice.type` | `string` | 是 | — | `invoice.select.type` | 开票选择 | `normal` |
| `invoice.content` | `string` | 是 | — | `invoice.content` | 开票内容 | `detail` |
| `invoice.titleId` | `string` | 是 | — | — | 选中的发票抬头 ID；不开票为空串 | `title-3001` |
| `invoice.receiveInvoiceId` | `string` | 是 | — | — | 选中的收票人 ID；不开票为空串 | `receiver-3001` |
| `invoice.email` | `string` | 是 | — | — | 接收邮箱；不开票为空串 | `buyer@example.com` |

### ShopUser
消费组件：user-header
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 用户 ID | `user-1001` |
| `nickname` | `string` | 是 | — | — | 昵称 | `山田舍客` |
| `avatar` | `string` | 是 | — | — | 头像 | `https://picsum.photos/seed/user-1001/120/120` |
| `phone` | `string` | 是 | — | — | 手机号，展示时脱敏 | `138****6688` |
| `memberLevel` | `string` | 是 | — | `member.level` | 会员等级 | `gold` |
| `memberName` | `string` | 是 | — | — | 会员等级名称 | `黄金会员` |
| `memberGrowth` | `number` | 是 | 点 | — | 当前成长值 | `3200` |
| `memberNextGrowth` | `number` | 是 | 点 | — | 下一等级所需成长值；满级为 0 | `5000` |
| `entries` | `ShopOrderEntry[]` | 是 | — | — | 订单快捷入口（待付款 / 待发货 / 待收货等） | `[]` |
| `entries[].code` | `string` | 是 | — | `order.entry.code` | 入口 code | `pending-payment` |
| `entries[].title` | `string` | 是 | — | — | 入口标题 | `待付款` |
| `entries[].iconUrl` | `string` | 是 | — | — | 入口图标 | `https://picsum.photos/seed/order-entry/80/80` |
| `entries[].count` | `number` | 是 | 笔 | — | 角标数；0 不展示 | `2` |

### ShopMember
消费组件：member-card
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 会员 ID | `member-1001` |
| `level` | `string` | 是 | — | `member.level` | 会员等级 | `gold` |
| `name` | `string` | 是 | — | — | 等级名称 | `黄金会员` |
| `growth` | `number` | 是 | 点 | — | 当前成长值 | `3200` |
| `nextGrowth` | `number` | 是 | 点 | — | 下一等级成长值；满级为 0 | `5000` |
| `benefits` | `string[]` | 是 | — | — | 会员权益文案，最多展示 6 条 | `["专属折扣","生日礼包"]` |
| `upgradeTip` | `string` | 是 | — | — | 升级提示；满级或无需提示为空串 | `再消费 1800 元升级铂金` |
| `renewText` | `string` | 是 | — | — | 开通 / 续费入口文案；空串不展示 | `立即续费` |
| `expireAt` | `string` | 是 | ISO 8601 带时区 | — | 会员到期时间 | `2027-10-30T23:59:59+08:00` |

### ShopInvoice
消费组件：invoice-selector、invoice-detail
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 发票 ID | `invoice-3001` |
| `orderId` | `string` | 是 | — | — | 关联订单 ID | `1927364500123456789` |
| `type` | `string` | 是 | — | `invoice.type` | 发票类型 | `normal` |
| `titleType` | `string` | 是 | — | `invoice.title-type` | 抬头类型 | `company` |
| `title` | `string` | 是 | — | — | 发票抬头 | `怀化南山田舍科技有限公司` |
| `taxNo` | `string` | 是 | — | — | 税号 | `91431200MA4L000000` |
| `amountFen` | `number` | 是 | 分 | — | 开票金额 | `28000` |
| `invoiceNo` | `string` | 是 | — | — | 发票号码；未开具为空串 | `04312000000012345678` |
| `invoiceCode` | `string` | 是 | — | — | 发票代码；未开具为空串 | `043120000000` |
| `status` | `string` | 是 | — | `invoice.status` | 开票状态 | `issued` |
| `email` | `string` | 是 | — | — | 接收邮箱 | `buyer@example.com` |
| `issuedAt` | `string` | 是 | ISO 8601 带时区 | — | 开票时间；未开具为空串 | `2026-10-30T11:00:00+08:00` |
| `rejectReason` | `string` | 是 | — | — | 驳回原因；空串表示无 | `` |
| `downloadUrl` | `string` | 是 | — | — | 下载地址；空串表示不可下载 | `https://picsum.photos/seed/invoice-3001/600/800` |

## 二、轻量实体（27）

### ShopCategory
消费组件：category
根类型：array

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 分类 ID | `cate-1001` |
| `name` | `string` | 是 | — | — | 分类名称 | `粮油米面` |
| `iconUrl` | `string` | 是 | — | — | 一级分类图标；空串不渲染 | `https://picsum.photos/seed/cate-1001/80/80` |
| `imageUrl` | `string` | 是 | — | — | 二级分类配图；空串不渲染 | `https://picsum.photos/seed/cate-1001/200/200` |
| `level` | `number` | 是 | 级 | — | 层级 1–3；组件按 level + parentId 归组出三级 | `1` |
| `parentId` | `string` | 是 | — | — | 父级分类 ID；一级为空串 | `` |
| `sort` | `number` | 是 | — | — | 排序值，越小越靠前 | `10` |
| `goodsCount` | `number` | 是 | 件 | — | 该分类商品数 | `128` |

### ShopFilterGroup
消费组件：goods-filter
根类型：array

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 筛选组 ID | `filter-brand` |
| `title` | `string` | 是 | — | — | 筛选组标题 | `品牌` |
| `type` | `string` | 是 | — | — | 筛选项形态：single / multiple / price / address（本组无枚举组） | `multiple` |
| `options` | `string[]` | 是 | — | — | 选项文案，与 values 下标一一对应 | `["南山田舍","山茶油"]` |
| `values` | `string[]` | 是 | — | — | 选项值 | `["brand-1","brand-2"]` |
| `selected` | `string[]` | 是 | — | — | 已选值 | `[]` |
| `isMultiple` | `boolean` | 是 | — | — | 是否多选 | `true` |
| `isExpanded` | `boolean` | 是 | — | — | 是否展开全部选项 | `false` |
| `minFen` | `number` | 是 | 分 | — | 价格区间下限；0 表示不限 | `0` |
| `maxFen` | `number` | 是 | 分 | — | 价格区间上限；0 表示不限 | `0` |
| `isCustomPrice` | `boolean` | 是 | — | — | 是否由用户手动输入价格区间 | `false` |

### ShopSearchData
消费组件：search-history
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `keyword` | `string` | 是 | — | — | 当前搜索词；空串表示未输入 | `山茶油` |
| `histories` | `string[]` | 是 | — | — | 最近搜索，按时间倒序 | `["山茶油","野生菌"]` |
| `hotWords` | `string[]` | 是 | — | — | 搜索发现 / 热搜词 | `["中秋礼盒","新米"]` |
| `isHistoryVisible` | `boolean` | 是 | — | — | 是否展示历史区 | `true` |
| `isHistoryCollapsed` | `boolean` | 是 | — | — | 历史区是否折叠 | `false` |
| `maxHistory` | `number` | 是 | 条 | — | 历史保留上限，超出由宿主裁剪 | `10` |

### ShopSearchSuggestItem
消费组件：search-suggest
根类型：array

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 联想项 ID | `suggest-1` |
| `text` | `string` | 是 | — | — | 联想词全文 | `山茶油 冷榨` |
| `type` | `string` | 是 | — | `search.suggest.type` | 联想项来源 | `suggest` |
| `highlight` | `string` | 是 | — | — | 需要高亮的片段；空串不高亮 | `山茶油` |

### ShopQa
消费组件：qa-panel
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `goodsId` | `string` | 是 | — | — | 所属商品 ID | `goods-88001` |
| `questions` | `ShopQaQuestion[]` | 是 | — | — | 问答列表 | `[]` |
| `total` | `number` | 是 | 条 | — | 问答总数 | `36` |
| `hasMore` | `boolean` | 是 | — | — | 是否还有下一页 | `true` |
| `canAsk` | `boolean` | 是 | — | — | 是否允许当前用户提问 | `true` |
| `questions[].id` | `string` | 是 | — | — | 问题 ID | `qa-1` |
| `questions[].question` | `string` | 是 | — | — | 问题正文 | `这个油适合高温炒菜吗` |
| `questions[].answer` | `string` | 是 | — | — | 答案正文；空串表示未回答 | `适合，烟点 220℃` |
| `questions[].askerName` | `string` | 是 | — | — | 提问人昵称（脱敏） | `山**客` |
| `questions[].answeredAt` | `string` | 是 | ISO 8601 带时区 | — | 回答时间；未回答为空串 | `2026-10-30T09:00:00+08:00` |
| `questions[].status` | `string` | 是 | — | `qa.status` | 问答状态 | `answered` |
| `questions[].helpfulCount` | `number` | 是 | 次 | — | 有帮助数 | `18` |

### ShopComment
消费组件：comment
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 评论 ID | `comment-4001` |
| `reviewId` | `string` | 是 | — | — | 关联评价 ID | `review-4001` |
| `userName` | `string` | 是 | — | — | 评论人昵称（匿名时脱敏） | `山**客` |
| `avatar` | `string` | 是 | — | — | 评论人头像 | `https://picsum.photos/seed/user-4001/80/80` |
| `score` | `number` | 是 | 分 | — | 评分 1–5 | `5` |
| `content` | `string` | 是 | — | — | 评论正文 | `油很香，包装仔细` |
| `images` | `string[]` | 是 | — | — | 评论图片，最多 9 张 | `[]` |
| `videos` | `string[]` | 是 | — | — | 评论视频，最多 1 条 | `[]` |
| `skuText` | `string` | 是 | — | — | 购买规格 | `500ml / 单瓶装` |
| `appendContent` | `string` | 是 | — | — | 追评正文；空串表示无追评 | `` |
| `appendImages` | `string[]` | 是 | — | — | 追评图片 | `[]` |
| `reply` | `string` | 是 | — | — | 商家回复；空串表示无回复 | `感谢支持，欢迎复购` |
| `likeCount` | `number` | 是 | 次 | — | 点赞数 | `12` |
| `isLiked` | `boolean` | 是 | — | — | 当前用户是否已点赞 | `false` |
| `createdAt` | `string` | 是 | ISO 8601 带时区 | — | 评论时间 | `2026-10-29T20:30:00+08:00` |
| `status` | `string` | 是 | — | `review.status` | 审核状态 | `published` |

### ShopCoupon
消费组件：coupon
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 优惠券 ID | `coupon-8001` |
| `title` | `string` | 是 | — | — | 券名称 | `满 99 减 10` |
| `type` | `string` | 是 | — | `coupon.type` | 券型 | `large` |
| `status` | `string` | 是 | — | `coupon.status` | 领取状态 | `available` |
| `amountFen` | `number` | 是 | 分 | — | 优惠金额 | `1000` |
| `thresholdFen` | `number` | 是 | 分 | — | 使用门槛；0 表示无门槛 | `9900` |
| `tagText` | `string` | 是 | — | — | 券角标文案；空串不展示 | `店铺券` |
| `validFrom` | `string` | 是 | ISO 8601 带时区 | — | 生效时间 | `2026-10-01T00:00:00+08:00` |
| `validTo` | `string` | 是 | ISO 8601 带时区 | — | 失效时间 | `2026-11-30T23:59:59+08:00` |
| `description` | `string` | 是 | — | — | 使用说明 | `仅限本店粮油类目` |
| `isReceived` | `boolean` | 是 | — | — | 当前用户是否已领取 | `false` |

### ShopUserCoupon
消费组件：coupon-picker、coupon-wallet
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 用户券 ID | `uc-8001` |
| `coupon` | `ShopCoupon` | 是 | — | — | 券定义 | `{}` |
| `status` | `string` | 是 | — | `user-coupon.status` | 用户券状态 | `available` |
| `isUsable` | `boolean` | 是 | — | — | 当前订单是否可用 | `true` |
| `reason` | `string` | 是 | — | — | 不可用原因；可用时为空串 | `` |
| `isBest` | `boolean` | 是 | — | — | 是否最佳券（用于推荐角标） | `false` |
| `isSelected` | `boolean` | 是 | — | — | 是否当前选中 | `false` |
| `discountFen` | `number` | 是 | 分 | — | 本单可抵扣金额 | `1000` |
| `expiresAt` | `string` | 是 | ISO 8601 带时区 | — | 用户券到期时间 | `2026-11-30T23:59:59+08:00` |

### ShopPay
消费组件：pay-method-picker、result-page
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 支付单 ID | `pay-9001` |
| `orderId` | `string` | 是 | — | — | 关联订单 ID | `1927364500123456789` |
| `amountFen` | `number` | 是 | 分 | — | 应付金额 | `28000` |
| `status` | `string` | 是 | — | `pay.status` | 支付状态 | `pending` |
| `methods` | `ShopPayMethod[]` | 是 | — | — | 可选支付方式 | `[]` |
| `selectedMethod` | `string` | 是 | — | — | 当前选中的支付方式 code；空串表示未选 | `wechat` |
| `balanceFen` | `number` | 是 | 分 | — | 账户余额 | `5000` |
| `isAgreementChecked` | `boolean` | 是 | — | — | 是否已勾选支付协议 | `false` |
| `paidAt` | `string` | 是 | ISO 8601 带时区 | — | 支付完成时间；未支付为空串 | `` |
| `transactionNo` | `string` | 是 | — | — | 支付渠道流水号；未支付为空串 | `` |
| `methods[].code` | `string` | 是 | — | `order.payment.method` | 支付方式 code | `wechat` |
| `methods[].name` | `string` | 是 | — | — | 支付方式名称 | `微信支付` |
| `methods[].iconUrl` | `string` | 是 | — | — | 支付方式图标 | `https://picsum.photos/seed/pay-wechat/80/80` |
| `methods[].balanceFen` | `number` | 是 | 分 | — | 该方式可用余额；非余额支付为 0 | `0` |
| `methods[].isDisabled` | `boolean` | 是 | — | — | 是否不可选 | `false` |
| `methods[].disabledReason` | `string` | 是 | — | — | 不可选原因；可选时为空串 | `` |
| `methods[].isRecommended` | `boolean` | 是 | — | — | 是否推荐 | `true` |

### ShopPoints
消费组件：points-center
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `available` | `number` | 是 | 积分 | — | 可用积分 | `1200` |
| `expiring` | `number` | 是 | 积分 | — | 即将过期积分 | `80` |
| `expiringAt` | `string` | 是 | ISO 8601 带时区 | — | 过期时间；0 积分时为空串 | `2026-12-31T23:59:59+08:00` |
| `total` | `number` | 是 | 积分 | — | 累计获得积分 | `8600` |
| `hasMore` | `boolean` | 是 | — | — | 是否还有下一页明细 | `true` |

### ShopWallet
消费组件：wallet-card
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 钱包 ID | `wallet-1001` |
| `balanceFen` | `number` | 是 | 分 | — | 可用余额 | `5000` |
| `frozenFen` | `number` | 是 | 分 | — | 冻结金额 | `0` |
| `updatedAt` | `string` | 是 | ISO 8601 带时区 | — | 余额更新时间 | `2026-10-30T09:00:00+08:00` |
| `canWithdraw` | `boolean` | 是 | — | — | 是否允许提现 | `false` |
| `withdrawTip` | `string` | 是 | — | — | 不可提现 / 冻结说明；空串不展示 | `余额仅可消费，不支持提现` |

### ShopFavorite
消费组件：favorites
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 收藏夹 ID | `favorite-1001` |
| `type` | `string` | 是 | — | `favorite.type` | 收藏类型 | `goods` |
| `items` | `ShopFavoriteItem[]` | 是 | — | — | 收藏项列表 | `[]` |
| `total` | `number` | 是 | 件 | — | 收藏总数 | `26` |
| `isEditing` | `boolean` | 是 | — | — | 是否处于批量管理态 | `false` |
| `invalidCount` | `number` | 是 | 件 | — | 失效收藏数 | `1` |
| `items[].id` | `string` | 是 | — | — | 收藏项 ID | `favorite-item-1` |
| `items[].type` | `string` | 是 | — | `favorite.type` | 收藏类型 | `goods` |
| `items[].targetId` | `string` | 是 | — | — | 商品或店铺 ID | `goods-88001` |
| `items[].title` | `string` | 是 | — | — | 标题 | `有机山茶油 500ml` |
| `items[].imageUrl` | `string` | 是 | — | — | 图片 | `https://picsum.photos/seed/goods-88001/200/200` |
| `items[].priceFen` | `number` | 是 | 分 | — | 当前售价；店铺收藏为 0 | `12800` |
| `items[].isInvalid` | `boolean` | 是 | — | — | 是否失效 | `false` |
| `items[].invalidReason` | `string` | 是 | — | — | 失效原因；有效时为空串 | `` |

### ShopHistory
消费组件：history
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 足迹 ID | `history-1001` |
| `groups` | `ShopHistoryGroup[]` | 是 | — | — | 按日期分组的浏览记录 | `[]` |
| `total` | `number` | 是 | 件 | — | 足迹总数 | `48` |
| `isEditing` | `boolean` | 是 | — | — | 是否处于批量删除态 | `false` |
| `groups[].date` | `string` | 是 | ISO 8601 日期 | — | 分组日期 | `2026-10-30` |
| `groups[].label` | `string` | 是 | — | — | 日期文案 | `今天` |
| `groups[].items` | `ShopHistoryItem[]` | 是 | — | — | 该日足迹 | `[]` |

### ShopMessageCenter
消费组件：message-center
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 消息中心 ID | `message-1001` |
| `groups` | `ShopMessageGroup[]` | 是 | — | — | 消息分组 | `[]` |
| `unreadTotal` | `number` | 是 | 条 | — | 未读总数 | `3` |
| `updatedAt` | `string` | 是 | ISO 8601 带时区 | — | 最后更新时间 | `2026-10-30T09:00:00+08:00` |
| `groups[].type` | `string` | 是 | — | `message.type` | 分组类型 | `trade` |
| `groups[].title` | `string` | 是 | — | — | 分组标题 | `交易消息` |
| `groups[].iconUrl` | `string` | 是 | — | — | 分组图标 | `https://picsum.photos/seed/msg-trade/80/80` |
| `groups[].unread` | `number` | 是 | 条 | — | 分组未读数 | `2` |
| `groups[].latestText` | `string` | 是 | — | — | 最新一条摘要 | `您的订单已发货` |
| `groups[].latestAt` | `string` | 是 | ISO 8601 带时区 | — | 最新一条时间 | `2026-10-30T09:00:00+08:00` |
| `groups[].items` | `ShopMessageItem[]` | 是 | — | — | 分组内消息 | `[]` |

### ShopConversation
消费组件：conversation-list
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 会话 ID | `conversation-3001` |
| `type` | `string` | 是 | — | `conversation.type` | 会话类型 | `shop` |
| `name` | `string` | 是 | — | — | 会话名称 | `南山田舍旗舰店` |
| `avatar` | `string` | 是 | — | — | 会话头像 | `https://picsum.photos/seed/shop-1001/80/80` |
| `lastText` | `string` | 是 | — | — | 最后一条消息摘要 | `您的包裹已发出` |
| `lastAt` | `string` | 是 | ISO 8601 带时区 | — | 最后一条消息时间 | `2026-10-30T18:20:00+08:00` |
| `unread` | `number` | 是 | 条 | — | 未读消息数 | `2` |
| `isPinned` | `boolean` | 是 | — | — | 是否置顶 | `true` |
| `isMuted` | `boolean` | 是 | — | — | 是否免打扰（免打扰只红点） | `false` |

### ShopDispute
消费组件：after-sale-dispute
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 纠纷 ID | `dispute-5001` |
| `afterSaleId` | `string` | 是 | — | — | 关联售后单 ID | `after-5001` |
| `status` | `string` | 是 | — | `dispute.status` | 纠纷状态 | `open` |
| `messages` | `ShopDisputeMessage[]` | 是 | — | — | 协商留言，按时间升序 | `[]` |
| `canEscalate` | `boolean` | 是 | — | — | 是否允许申请平台介入 | `true` |
| `canClose` | `boolean` | 是 | — | — | 是否允许关闭协商 | `true` |
| `escalatedAt` | `string` | 是 | ISO 8601 带时区 | — | 申请平台介入时间；未申请为空串 | `` |
| `closedAt` | `string` | 是 | ISO 8601 带时区 | — | 关闭时间；未关闭为空串 | `` |
| `createdAt` | `string` | 是 | ISO 8601 带时区 | — | 创建时间 | `2026-10-30T09:00:00+08:00` |
| `messages[].id` | `string` | 是 | — | — | 留言 ID | `dispute-msg-1` |
| `messages[].role` | `string` | 是 | — | `dispute.role` | 留言方角色 | `user` |
| `messages[].text` | `string` | 是 | — | — | 留言内容 | `商品收到时已破损` |
| `messages[].evidenceUrls` | `string[]` | 是 | — | — | 举证图片 | `[]` |
| `messages[].createdAt` | `string` | 是 | ISO 8601 带时区 | — | 留言时间 | `2026-10-30T09:00:00+08:00` |

### ShopDeliveryRange
消费组件：delivery-range
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 查询记录 ID | `range-9001` |
| `address` | `ShopAddressRecognized` | 是 | — | — | 查询地址 | `{}` |
| `status` | `string` | 是 | — | `delivery-range.status` | 可达状态 | `available` |
| `feeFen` | `number` | 是 | 分 | — | 预计运费；不可达时为 0 | `800` |
| `estimatedAt` | `string` | 是 | ISO 8601 带时区 | — | 预计送达时间；不可达为空串 | `2026-10-31T18:00:00+08:00` |
| `tip` | `string` | 是 | — | — | 超区 / 加价提示；空串不展示 | `` |
| `queriedAt` | `string` | 是 | ISO 8601 带时区 | — | 查询时间 | `2026-10-30T09:00:00+08:00` |
| `address.name` | `string` | 是 | — | — | 解析出的收货人；失败为空串 | `刘**` |
| `address.phone` | `string` | 是 | — | — | 解析出的手机号；失败为空串 | `138****6688` |
| `address.province` | `string` | 是 | — | — | 省；失败为空串 | `湖南省` |
| `address.city` | `string` | 是 | — | — | 市；失败为空串 | `怀化市` |
| `address.district` | `string` | 是 | — | — | 区 / 县；失败为空串 | `鹤城区` |
| `address.street` | `string` | 是 | — | — | 街道；失败为空串 | `迎丰街道` |
| `address.detail` | `string` | 是 | — | — | 详细地址；失败为空串 | `迎丰中路 88 号 3 栋 2 单元 601` |
| `address.isSuccess` | `boolean` | 是 | — | — | 是否识别成功 | `true` |

### ShopInstallAppointment
消费组件：install-appointment
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 安装预约 ID | `install-9001` |
| `orderId` | `string` | 是 | — | — | 关联订单 ID | `1927364500123456789` |
| `status` | `string` | 是 | — | `install.status` | 预约状态 | `pending` |
| `appointmentDate` | `string` | 是 | ISO 8601 日期 | — | 预约日期 | `2026-11-02` |
| `slot` | `string` | 是 | — | — | 预约时段文案 | `14:00–16:00` |
| `address` | `ShopAddress` | 是 | — | — | 安装地址 | `{}` |
| `contactName` | `string` | 是 | — | — | 联系人 | `刘**` |
| `contactPhone` | `string` | 是 | — | — | 联系电话，展示时脱敏 | `138****6688` |
| `remark` | `string` | 是 | — | — | 备注；空串表示无 | `` |
| `createdAt` | `string` | 是 | ISO 8601 带时区 | — | 创建时间 | `2026-10-30T09:00:00+08:00` |
| `updatedAt` | `string` | 是 | ISO 8601 带时区 | — | 最后更新时间 | `2026-10-30T09:00:00+08:00` |

### ShopAgreement
消费组件：agreement-check
根类型：array

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 协议 ID | `agreement-1` |
| `type` | `string` | 是 | — | `agreement.type` | 协议类型 | `user` |
| `title` | `string` | 是 | — | — | 协议标题 | `用户协议` |
| `url` | `string` | 是 | — | — | 协议详情地址 | `https://example.com/agreement/user` |
| `isRequired` | `boolean` | 是 | — | — | 是否必选 | `true` |
| `isChecked` | `boolean` | 是 | — | — | 是否已勾选 | `false` |

### ShopReturnLogistics
消费组件：return-logistics-form
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 退货物流 ID | `return-5001` |
| `afterSaleId` | `string` | 是 | — | — | 关联售后单 ID | `after-5001` |
| `carrier` | `ShopCarrier` | 是 | — | — | 承运商 | `{}` |
| `trackingNo` | `string` | 是 | — | — | 运单号 | `SF1234567890123` |
| `shippedAt` | `string` | 是 | ISO 8601 带时区 | — | 寄出时间 | `2026-10-30T09:00:00+08:00` |
| `evidenceUrls` | `string[]` | 是 | — | — | 寄件凭证图片 | `[]` |
| `status` | `string` | 是 | — | `return-logistics.status` | 物流状态 | `submitted` |
| `submittedAt` | `string` | 是 | ISO 8601 带时区 | — | 提交时间；未提交为空串 | `` |
| `carrier.code` | `string` | 是 | — | — | 承运商编码 | `SF` |
| `carrier.name` | `string` | 是 | — | — | 承运商名称 | `顺丰速运` |
| `carrier.phone` | `string` | 是 | — | — | 客服电话；空串不展示 | `95338` |
| `carrier.logoUrl` | `string` | 是 | — | — | 承运商 logo；空串不展示 | `` |

### ShopQuickEnterItem
消费组件：quick-enter
根类型：array

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 入口 ID | `quick-1` |
| `title` | `string` | 是 | — | — | 入口标题 | `领券中心` |
| `iconUrl` | `string` | 是 | — | — | 入口图标 | `https://picsum.photos/seed/quick-1/80/80` |
| `url` | `string` | 是 | — | — | 跳转地址 | `/pages/shop/coupon-wallet` |
| `badge` | `string` | 是 | — | — | 角标文案；空串不展示 | `HOT` |
| `groupIndex` | `number` | 是 | 组 | — | 所在屏序号，从 1 开始 | `1` |

### ShopEcard
消费组件：ecard
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 电子卡 ID | `ecard-1001` |
| `title` | `string` | 是 | — | — | 电子卡名称 | `南山田舍礼品卡` |
| `coverUrl` | `string` | 是 | — | — | 卡面图 | `https://picsum.photos/seed/ecard-1001/600/360` |
| `denominationFen` | `number` | 是 | 分 | — | 选中的固定面值；0 表示使用自定义面值 | `10000` |
| `customFen` | `number` | 是 | 分 | — | 自定义面值；denominationFen 非 0 时为 0 | `0` |
| `minFen` | `number` | 是 | 分 | — | 自定义面值下限 | `1000` |
| `maxFen` | `number` | 是 | 分 | — | 自定义面值上限 | `500000` |
| `stepFen` | `number` | 是 | 分 | — | 自定义面值步进 | `1000` |
| `quantity` | `number` | 是 | 件 | — | 购买数量，≥ 1 | `1` |
| `totalFen` | `number` | 是 | 分 | — | 总价 = 面值 × 数量，由宿主计算后传入 | `10000` |
| `description` | `string` | 是 | — | — | 使用说明 | `有效期 3 年，不支持退换` |

### ShopInvoiceTitle
消费组件：invoice-title-edit、invoice-title-list
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 抬头 ID | `title-3001` |
| `title` | `string` | 是 | — | — | 发票抬头 | `怀化南山田舍科技有限公司` |
| `titleType` | `string` | 是 | — | `invoice.title-type` | 抬头类型 | `company` |
| `type` | `string` | 是 | — | `invoice.type` | 发票类型 | `normal` |
| `taxNo` | `string` | 是 | — | — | 税号；个人抬头为空串 | `91431200MA4L000000` |
| `bankName` | `string` | 是 | — | — | 开户银行；专票才有，否则空串 | `` |
| `bankAccount` | `string` | 是 | — | — | 银行账号；专票才有，否则空串 | `` |
| `companyAddress` | `string` | 是 | — | — | 企业地址；专票才有，否则空串 | `` |
| `companyPhone` | `string` | 是 | — | — | 企业电话；专票才有，否则空串 | `` |
| `status` | `string` | 是 | — | `invoice.status` | 审批状态 | `issued` |
| `isDefault` | `boolean` | 是 | — | — | 是否默认抬头 | `true` |
| `createdAt` | `string` | 是 | ISO 8601 带时区 | — | 创建时间 | `2026-10-01T09:00:00+08:00` |

### ShopReceiveInvoice
消费组件：receive-invoice-edit、receive-invoice-list
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 收票人 ID | `receiver-3001` |
| `name` | `string` | 是 | — | — | 收票人姓名 | `刘**` |
| `phone` | `string` | 是 | — | — | 手机号，展示时脱敏 | `138****6688` |
| `province` | `string` | 是 | — | — | 省 | `湖南省` |
| `city` | `string` | 是 | — | — | 市 | `怀化市` |
| `district` | `string` | 是 | — | — | 区 / 县 | `鹤城区` |
| `detail` | `string` | 是 | — | — | 详细地址 | `迎丰中路 88 号 3 栋 2 单元 601` |
| `regionIds` | `string[]` | 是 | — | — | 省市区编码，从粗到细 | `["430000","431200","431202"]` |
| `isDefault` | `boolean` | 是 | — | — | 是否默认收票人 | `false` |
| `ext` | `ShopReceiveInvoiceExt` | 是 | — | — | 扩展字段（邮箱等），逐条展示 | `{}` |
| `email` | `string` | 是 | — | — | 接收邮箱 | `buyer@example.com` |
| `ext.key` | `string` | 是 | — | — | 扩展字段键 | `email` |
| `ext.label` | `string` | 是 | — | — | 扩展字段名 | `邮箱` |
| `ext.value` | `string` | 是 | — | — | 扩展字段值 | `buyer@example.com` |

### ShopService
消费组件：service-card、quick-reply、chat-window 头部
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 客服 ID | `service-3001` |
| `type` | `string` | 是 | — | `service.type` | 客服类型 | `store` |
| `name` | `string` | 是 | — | — | 客服名称 | `南山田舍客服` |
| `avatar` | `string` | 是 | — | — | 客服头像 | `https://picsum.photos/seed/service-3001/80/80` |
| `phone` | `string` | 是 | — | — | 客服电话；非电话客服为空串 | `400-000-0000` |
| `isOnline` | `boolean` | 是 | — | — | 是否在线 | `true` |
| `workTime` | `string` | 是 | — | — | 在线时间文案 | `09:00–21:00` |
| `queueTip` | `string` | 是 | — | — | 排队提示；空串不展示 | `当前排队 2 人` |
| `rating` | `number` | 是 | 分 | — | 客服满意度 0–5，一位小数 | `4.9` |

### ShopVerifyCode
消费组件：verify-code
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 核销码 ID | `verify-9001` |
| `orderId` | `string` | 是 | — | — | 关联订单 ID | `1927364500123456789` |
| `code` | `string` | 是 | — | — | 数字核销码 | `8823 4412 0091` |
| `qrUrl` | `string` | 是 | — | — | 二维码内容地址；空串显示占位 | `https://example.com/v/882344120091` |
| `status` | `string` | 是 | — | `verify-code.status` | 核销状态 | `valid` |
| `expiresAt` | `string` | 是 | ISO 8601 带时区 | — | 过期时间 | `2026-11-30T23:59:59+08:00` |
| `isRefreshable` | `boolean` | 是 | — | — | 是否允许刷新 | `true` |
| `brightnessTip` | `string` | 是 | — | — | 亮度提示文案 | `请调高屏幕亮度后出示` |

### ShopReceipt
消费组件：receipt-card
根类型：object

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 收货确认 ID | `receipt-9001` |
| `orderId` | `string` | 是 | — | — | 关联订单 ID | `1927364500123456789` |
| `receiverName` | `string` | 是 | — | — | 收货人姓名（脱敏） | `刘**` |
| `receiverPhone` | `string` | 是 | — | — | 收货人手机号（脱敏） | `138****6688` |
| `addressText` | `string` | 是 | — | — | 完整地址文案 | `湖南省怀化市鹤城区迎丰中路 88 号 3 栋 2 单元 601` |
| `estimatedAt` | `string` | 是 | ISO 8601 带时区 | — | 预计送达时间 | `2026-10-31T18:00:00+08:00` |
| `status` | `string` | 是 | — | `receipt.status` | 收货状态 | `pending` |
| `isConfirmable` | `boolean` | 是 | — | — | 是否允许确认收货 | `true` |
| `confirmedAt` | `string` | 是 | ISO 8601 带时区 | — | 确认时间；未确认为空串 | `` |

## 三、嵌套类型（53）

### 嵌套 ShopTag
消费组件：goods-card、product-feed

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `text` | `string` | 是 | — | — | 角标文案 | `限时特惠` |
| `type` | `string` | 是 | — | `goods.tag.type` | 角标类型 | `promo` |

### 嵌套 ShopPromotion
消费组件：goods-card、promotion-bar、order-card

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `type` | `string` | 是 | — | `goods.promotion.type` | 促销类型 | `coupon` |
| `text` | `string` | 是 | — | — | 促销文案 | `满 99 减 10` |
| `amountFen` | `number` | 是 | 分 | — | 直降 / 满减金额；无金额时为 0 | `1000` |
| `thresholdFen` | `number` | 是 | 分 | — | 满减门槛；0 表示无门槛 | `9900` |

### 嵌套 ShopShop
消费组件：goods-card、order-card、shop-card

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 店铺 ID | `shop-1001` |
| `name` | `string` | 是 | — | — | 店铺名称 | `南山田舍旗舰店` |
| `logoUrl` | `string` | 是 | — | — | 店铺头像 | `https://picsum.photos/seed/shop-1001/80/80` |

### 嵌套 ShopSkuGroup
消费组件：sku

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 规格组 ID | `group-color` |
| `name` | `string` | 是 | — | — | 规格组名称 | `颜色` |
| `values` | `ShopSkuValue[]` | 是 | — | — | 规格值 | `[]` |

### 嵌套 ShopSkuValue
消费组件：sku

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 规格值 ID | `value-green` |
| `text` | `string` | 是 | — | — | 规格值文案 | `墨绿` |
| `imageUrl` | `string` | 是 | — | — | 规格值图片；空串显示文字 | `` |
| `isSelected` | `boolean` | 是 | — | — | 是否选中 | `false` |
| `isDisabled` | `boolean` | 是 | — | — | 是否不可选 | `false` |

### 嵌套 ShopSkuItem
消费组件：sku

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | SKU ID | `sku-88001-2` |
| `groupId` | `string` | 是 | — | — | 所属规格组 ID | `group-color` |
| `valueIds` | `string[]` | 是 | — | — | 组合命中的规格值 ID | `["value-green","value-500"]` |
| `stock` | `number` | 是 | 件 | — | 该组合库存 | `12` |
| `priceFen` | `number` | 是 | 分 | — | 该组合售价 | `12800` |
| `imageUrl` | `string` | 是 | — | — | 该组合图片 | `` |
| `isDisabled` | `boolean` | 是 | — | — | 是否不可选 | `false` |

### 嵌套 ShopCartItem
消费组件：cart-item、cart-bar ×3、settle-bar

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 购物车行 ID | `cart-item-1` |
| `goodsId` | `string` | 是 | — | — | 商品 ID | `goods-88001` |
| `skuId` | `string` | 是 | — | — | SKU ID | `sku-88001-2` |
| `title` | `string` | 是 | — | — | 商品标题 | `有机山茶油 500ml` |
| `imageUrl` | `string` | 是 | — | — | 商品图 | `https://picsum.photos/seed/goods-88001/200/200` |
| `skuText` | `string` | 是 | — | — | 规格文案 | `墨绿 / 500ml` |
| `priceFen` | `number` | 是 | 分 | — | 单价 | `12800` |
| `originPriceFen` | `number` | 是 | 分 | — | 划线价；0 不展示 | `15800` |
| `quantity` | `number` | 是 | 件 | — | 购买数量，≥ 1 | `2` |
| `stock` | `number` | 是 | 件 | — | 可售库存 | `86` |
| `isChecked` | `boolean` | 是 | — | — | 是否勾选 | `true` |
| `isInvalid` | `boolean` | 是 | — | — | 是否失效 | `false` |
| `invalidReason` | `string` | 是 | — | — | 失效原因；有效时为空串 | `` |
| `shopId` | `string` | 是 | — | — | 店铺 ID | `shop-1001` |
| `shopName` | `string` | 是 | — | — | 店铺名称 | `南山田舍旗舰店` |
| `promotionText` | `string` | 是 | — | — | 凑单提示；空串不展示 | `再买 20 元减 10 元` |

### 嵌套 ShopOrderItem
消费组件：order-card、order-detail、after-sale-apply

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 订单行 ID | `1927364500123456790` |
| `goodsId` | `string` | 是 | — | — | 商品 ID | `goods-88001` |
| `skuId` | `string` | 是 | — | — | SKU ID | `sku-88001-2` |
| `title` | `string` | 是 | — | — | 商品标题 | `有机山茶油 500ml` |
| `imageUrl` | `string` | 是 | — | — | 商品图 | `https://picsum.photos/seed/goods-88001/200/200` |
| `skuText` | `string` | 是 | — | — | 规格文案 | `墨绿 / 500ml` |
| `priceFen` | `number` | 是 | 分 | — | 成交单价 | `12800` |
| `quantity` | `number` | 是 | 件 | — | 购买数量，≥ 1 | `2` |
| `refundStatus` | `string` | 是 | — | — | 行级退款状态文案；空串表示无售后 | `` |
| `isReviewed` | `boolean` | 是 | — | — | 该行是否已评价 | `false` |
| `afterSaleId` | `string` | 是 | — | — | 关联售后单 ID；空串表示无 | `` |

### 嵌套 ShopOrderAmounts
消费组件：order-card、amount-summary、checkout

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `goodsFen` | `number` | 是 | 分 | — | 商品总额 | `29200` |
| `freightFen` | `number` | 是 | 分 | — | 运费 | `800` |
| `discountFen` | `number` | 是 | 分 | — | 优惠总额 | `2000` |
| `couponFen` | `number` | 是 | 分 | — | 优惠券抵扣 | `1000` |
| `pointsFen` | `number` | 是 | 分 | — | 积分抵扣 | `1000` |
| `taxFen` | `number` | 是 | 分 | — | 税费 | `0` |
| `payableFen` | `number` | 是 | 分 | — | 应付 = 商品 + 运费 − 优惠 | `28000` |
| `paidFen` | `number` | 是 | 分 | — | 实付金额；未支付为 0 | `28000` |
| `refundedFen` | `number` | 是 | 分 | — | 已退金额 | `0` |

### 嵌套 ShopOrderPayment
消费组件：order-card、order-detail-header、pay-method-picker

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `method` | `string` | 是 | — | `order.payment.method` | 支付方式 | `wechat` |
| `amountFen` | `number` | 是 | 分 | — | 支付金额 | `28000` |
| `paidAt` | `string` | 是 | ISO 8601 带时区 | — | 支付时间；未支付为空串 | `2026-10-28T10:12:33+08:00` |
| `transactionNo` | `string` | 是 | — | — | 渠道流水号；未支付为空串 | `` |

### 嵌套 ShopOrderDelivery
消费组件：order-card、order-detail、logistics-card

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `type` | `string` | 是 | — | `delivery.type` | 配送方式 | `express` |
| `feeFen` | `number` | 是 | 分 | — | 运费 | `800` |
| `carrierName` | `string` | 是 | — | — | 承运商名称；未发货为空串 | `顺丰速运` |
| `trackingNo` | `string` | 是 | — | — | 运单号；未发货为空串 | `SF1234567890123` |
| `estimatedAt` | `string` | 是 | ISO 8601 带时区 | — | 预计送达时间；未估算为空串 | `2026-10-31T18:00:00+08:00` |

### 嵌套 ShopOrderAction
消费组件：order-card、order-detail

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `code` | `string` | 是 | — | `order.action` | 动作 code | `confirm-receipt` |
| `text` | `string` | 是 | — | — | 按钮文案 | `确认收货` |
| `isPrimary` | `boolean` | 是 | — | — | 是否主按钮 | `true` |
| `isDisabled` | `boolean` | 是 | — | — | 是否置灰 | `false` |

### 嵌套 ShopOrderInvoice
消费组件：order-card、invoice-detail

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `type` | `string` | 是 | — | `invoice.type` | 发票类型 | `normal` |
| `titleType` | `string` | 是 | — | `invoice.title-type` | 抬头类型 | `company` |
| `title` | `string` | 是 | — | — | 发票抬头 | `怀化南山田舍科技有限公司` |
| `taxNo` | `string` | 是 | — | — | 税号；个人抬头为空串 | `91431200MA4L000000` |
| `status` | `string` | 是 | — | `invoice.status` | 开票状态 | `issued` |
| `amountFen` | `number` | 是 | 分 | — | 开票金额 | `28000` |

### 嵌套 ShopAfterSaleItem
消费组件：after-sale-apply、after-sale-detail、refund-summary

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `orderItemId` | `string` | 是 | — | — | 订单行 ID | `1927364500123456790` |
| `goodsId` | `string` | 是 | — | — | 商品 ID | `goods-88001` |
| `title` | `string` | 是 | — | — | 商品标题 | `有机山茶油 500ml` |
| `imageUrl` | `string` | 是 | — | — | 商品图 | `https://picsum.photos/seed/goods-88001/200/200` |
| `skuText` | `string` | 是 | — | — | 规格文案 | `墨绿 / 500ml` |
| `priceFen` | `number` | 是 | 分 | — | 成交单价 | `12800` |
| `quantity` | `number` | 是 | 件 | — | 售后数量 | `1` |
| `refundFen` | `number` | 是 | 分 | — | 本行申请退款金额 | `12800` |

### 嵌套 ShopAfterSaleAmounts
消费组件：refund-summary、after-sale-detail

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `goodsFen` | `number` | 是 | 分 | — | 商品金额 | `12800` |
| `freightFen` | `number` | 是 | 分 | — | 运费 | `800` |
| `discountFen` | `number` | 是 | 分 | — | 优惠分摊 | `1000` |
| `refundedFen` | `number` | 是 | 分 | — | 已退金额 | `0` |
| `refundableFen` | `number` | 是 | 分 | — | 本次可退 | `12600` |
| `actualFen` | `number` | 是 | 分 | — | 实退金额 | `12600` |

### 嵌套 ShopAfterSaleNode
消费组件：after-sale-detail、after-sale-record

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `code` | `string` | 是 | — | — | 节点 code | `pending` |
| `title` | `string` | 是 | — | — | 节点标题 | `待审核` |
| `text` | `string` | 是 | — | — | 节点说明；空串不展示 | `商家将在 48 小时内处理` |
| `createdAt` | `string` | 是 | ISO 8601 带时区 | — | 节点时间 | `2026-10-30T09:00:00+08:00` |

### 嵌套 ShopEvidence
消费组件：after-sale-apply、after-sale-dispute、review-form

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `type` | `string` | 是 | — | `evidence.type` | 凭证类型 | `image` |
| `url` | `string` | 是 | — | — | 凭证地址 | `https://picsum.photos/seed/evidence-1/600/800` |
| `thumbnailUrl` | `string` | 是 | — | — | 缩略图地址；视频必填 | `` |

### 嵌套 ShopCarrier
消费组件：logistics-card、return-logistics-form

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `code` | `string` | 是 | — | — | 承运商编码 | `SF` |
| `name` | `string` | 是 | — | — | 承运商名称 | `顺丰速运` |
| `phone` | `string` | 是 | — | — | 客服电话；空串不展示 | `95338` |
| `logoUrl` | `string` | 是 | — | — | 承运商 logo；空串不展示 | `` |

### 嵌套 ShopLogisticsNode
消费组件：logistics-timeline、logistics-card

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 节点 ID | `node-7001-3` |
| `status` | `string` | 是 | — | `logistics.status` | 节点状态 | `in-transit` |
| `text` | `string` | 是 | — | — | 节点文案 | `快件已到达怀化转运中心` |
| `address` | `string` | 是 | — | — | 节点地点；空串不展示 | `怀化市鹤城区` |
| `createdAt` | `string` | 是 | ISO 8601 带时区 | — | 节点时间 | `2026-10-30T18:00:00+08:00` |

### 嵌套 ShopPickupPoint
消费组件：pickup-point

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 自提点 ID | `pickup-9001` |
| `name` | `string` | 是 | — | — | 门店名称 | `南山田舍怀化店` |
| `address` | `string` | 是 | — | — | 门店地址 | `迎丰中路 88 号` |
| `distance` | `number` | 是 | 米 | — | 距用户距离 | `1200` |
| `phone` | `string` | 是 | — | — | 门店电话 | `0745-0000000` |
| `workTime` | `string` | 是 | — | — | 营业时间 | `09:00–21:00` |
| `isSelected` | `boolean` | 是 | — | — | 是否选中 | `false` |

### 嵌套 ShopDeliveryDate
消费组件：delivery-date、delivery ×4

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `date` | `string` | 是 | ISO 8601 日期 | — | 日期 | `2026-10-31` |
| `label` | `string` | 是 | — | — | 日期文案 | `明天` |
| `week` | `string` | 是 | — | — | 星期文案 | `周六` |
| `isDisabled` | `boolean` | 是 | — | — | 是否不可选 | `false` |
| `slots` | `ShopDeliverySlot[]` | 是 | — | — | 该日可选时段 | `[]` |

### 嵌套 ShopDeliverySlot
消费组件：delivery-datetime、delivery-datetime-accurate、delivery-appointment

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 时段 ID | `slot-1430` |
| `text` | `string` | 是 | — | — | 时段文案 | `14:00–16:00` |
| `startAt` | `string` | 是 | ISO 8601 带时区 | — | 时段开始 | `2026-10-31T14:00:00+08:00` |
| `endAt` | `string` | 是 | ISO 8601 带时区 | — | 时段结束 | `2026-10-31T16:00:00+08:00` |
| `feeFen` | `number` | 是 | 分 | — | 该时段加价；0 表示不加价 | `0` |
| `isAvailable` | `boolean` | 是 | — | — | 是否可约 | `true` |
| `disabledReason` | `string` | 是 | — | — | 不可约原因；可约时为空串 | `` |

### 嵌套 ShopChatSession
消费组件：conversation-list、chat-window

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 会话 ID | `session-3001` |
| `name` | `string` | 是 | — | — | 会话名称 | `南山田舍客服` |
| `avatar` | `string` | 是 | — | — | 会话头像 | `https://picsum.photos/seed/shop-1001/80/80` |
| `isOnline` | `boolean` | 是 | — | — | 客服是否在线 | `true` |
| `lastText` | `string` | 是 | — | — | 最后一条消息摘要 | `您好，请问有什么可以帮您` |
| `lastAt` | `string` | 是 | ISO 8601 带时区 | — | 最后一条消息时间 | `2026-10-30T18:20:00+08:00` |
| `unread` | `number` | 是 | 条 | — | 未读消息数 | `0` |

### 嵌套 ShopChatMessage
消费组件：chat-bubble、chat-window

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 消息 ID | `msg-3001-8` |
| `type` | `string` | 是 | — | `chat.message.type` | 消息类型 | `text` |
| `direction` | `string` | 是 | — | `chat.message.direction` | 消息方向 | `in` |
| `status` | `string` | 是 | — | `chat.message.status` | 发送状态 | `sent` |
| `content` | `string` | 是 | — | — | 文本内容；非文本消息为空串 | `您好，请问有什么可以帮您` |
| `imageUrl` | `string` | 是 | — | — | 图片地址；仅图片消息 | `` |
| `goods` | `ShopGoods` | 是 | — | — | 商品卡数据；仅商品消息 | `{}` |
| `order` | `ShopOrder` | 是 | — | — | 订单卡数据；仅订单消息 | `{}` |
| `systemText` | `string` | 是 | — | — | 系统提示文案；仅系统消息 | `` |
| `createdAt` | `string` | 是 | ISO 8601 带时区 | — | 发送时间 | `2026-10-30T18:20:00+08:00` |
| `sender` | `ShopChatSender` | 是 | — | — | 发送人 | `{}` |

### 嵌套 ShopChatSender
消费组件：chat-bubble

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 发送人 ID | `service-3001` |
| `name` | `string` | 是 | — | — | 发送人名称 | `南山田舍客服` |
| `avatar` | `string` | 是 | — | — | 发送人头像 | `https://picsum.photos/seed/service-3001/80/80` |
| `role` | `string` | 是 | — | `chat.sender.role` | 发送人角色 | `service` |

### 嵌套 ShopReceiveInvoiceExt
消费组件：receive-invoice-list、receive-invoice-edit

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `key` | `string` | 是 | — | — | 扩展字段键 | `email` |
| `label` | `string` | 是 | — | — | 扩展字段名 | `邮箱` |
| `value` | `string` | 是 | — | — | 扩展字段值 | `buyer@example.com` |

### 嵌套 ShopResultDetail
消费组件：result-page

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `label` | `string` | 是 | — | — | 明细名称 | `订单号` |
| `value` | `string` | 是 | — | — | 明细值 | `SO2026102800012345` |

### 嵌套 ShopInstallment
消费组件：price-block

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `periods` | `number` | 是 | 期 | — | 分期期数 | `3` |
| `amountFen` | `number` | 是 | 分 | — | 每期金额 | `4267` |
| `feeFen` | `number` | 是 | 分 | — | 分期手续费；0 表示免息 | `0` |
| `text` | `string` | 是 | — | — | 分期文案 | `3 期免息` |

### 嵌套 ShopAmountRow
消费组件：amount-summary、refund-summary

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `type` | `string` | 是 | — | `amount.row.type` | 金额行类型 | `goods` |
| `label` | `string` | 是 | — | — | 行名称 | `商品金额` |
| `amountFen` | `number` | 是 | 分 | — | 行金额 | `25600` |
| `isEmphasized` | `boolean` | 是 | — | — | 是否加粗强调 | `false` |
| `formula` | `string` | 是 | — | — | 展开后的计算公式；空串不展示 | `` |

### 嵌套 ShopGoodsMedia
消费组件：goods-gallery

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `type` | `string` | 是 | — | `goods.media.type` | 媒体类型 | `image` |
| `url` | `string` | 是 | — | — | 媒体地址 | `https://picsum.photos/seed/goods-88001/800/800` |
| `coverUrl` | `string` | 是 | — | — | 视频封面；图片为空串 | `` |
| `duration` | `number` | 是 | 秒 | — | 视频时长；图片为 0 | `0` |

### 嵌套 ShopServicePromise
消费组件：service-promise

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `type` | `string` | 是 | — | `goods.promise.type` | 保障类型 | `authentic` |
| `text` | `string` | 是 | — | — | 标签文案 | `正品保障` |
| `description` | `string` | 是 | — | — | 点击后的说明文案；空串不弹层 | `假一赔十` |

### 嵌套 ShopReviewSummary
消费组件：review-summary

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `score` | `number` | 是 | 分 | — | 综合评分 0–5 | `4.8` |
| `total` | `number` | 是 | 条 | — | 评价总数 | `356` |
| `goodRate` | `number` | 是 | % | — | 好评率 0–100 | `98` |
| `tags` | `ShopReviewTag[]` | 是 | — | — | 评价标签云 | `[]` |
| `latest` | `ShopReview` | 是 | — | — | 首条评价摘要 | `{}` |

### 嵌套 ShopReviewTag
消费组件：review-summary、review-detail、review-form

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `text` | `string` | 是 | — | — | 标签文案 | `质量好` |
| `type` | `string` | 是 | — | `review.tag.type` | 标签类型 | `good` |
| `count` | `number` | 是 | 条 | — | 携带该标签的评价数 | `128` |

### 嵌套 ShopParamGroup
消费组件：goods-params

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `title` | `string` | 是 | — | — | 参数组标题 | `规格参数` |
| `items` | `ShopParamItem[]` | 是 | — | — | 参数项 | `[]` |

### 嵌套 ShopParamItem
消费组件：goods-params

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `label` | `string` | 是 | — | — | 参数名 | `净含量` |
| `value` | `string` | 是 | — | — | 参数值 | `500ml` |
| `isCopyable` | `boolean` | 是 | — | — | 是否允许点击复制 | `false` |

### 嵌套 ShopSortOption
消费组件：sort-bar

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `value` | `string` | 是 | — | `goods.sort.type` | 排序值 | `default` |
| `label` | `string` | 是 | — | — | 排序文案 | `综合` |
| `isActive` | `boolean` | 是 | — | — | 是否当前排序 | `true` |

### 嵌套 ShopGoodsActions
消费组件：detail-action-bar

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `isFavorited` | `boolean` | 是 | — | — | 是否已收藏 | `false` |
| `cartCount` | `number` | 是 | 件 | — | 购物车角标数 | `3` |
| `isServiceEnabled` | `boolean` | 是 | — | — | 客服入口是否可用 | `true` |
| `isBuyEnabled` | `boolean` | 是 | — | — | 购买按钮是否可用 | `true` |

### 嵌套 ShopOrderProgress
消费组件：order-progress

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `nodes` | `ShopOrderProgressNode[]` | 是 | — | — | 进度节点 | `[]` |
| `currentIndex` | `number` | 是 | — | — | 当前节点下标，从 0 开始 | `2` |
| `exceptionText` | `string` | 是 | — | — | 异常节点提示；空串不展示 | `` |

### 嵌套 ShopOrderProgressNode
消费组件：order-progress

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `code` | `string` | 是 | — | `order.progress.code` | 节点 code | `shipped` |
| `title` | `string` | 是 | — | — | 节点标题 | `已发货` |
| `text` | `string` | 是 | — | — | 节点说明；空串不展示 | `顺丰速运 SF1234567890123` |
| `createdAt` | `string` | 是 | ISO 8601 带时区 | — | 节点时间 | `2026-10-29T09:30:00+08:00` |
| `isActive` | `boolean` | 是 | — | — | 是否当前节点 | `true` |

### 嵌套 ShopOrderEntry
消费组件：user-header、order-list 角标

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `code` | `string` | 是 | — | `order.entry.code` | 入口 code | `pending-payment` |
| `title` | `string` | 是 | — | — | 入口标题 | `待付款` |
| `iconUrl` | `string` | 是 | — | — | 入口图标 | `https://picsum.photos/seed/order-entry/80/80` |
| `count` | `number` | 是 | 笔 | — | 角标数；0 不展示 | `2` |

### 嵌套 ShopDisputeMessage
消费组件：after-sale-dispute

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 留言 ID | `dispute-msg-1` |
| `role` | `string` | 是 | — | `dispute.role` | 留言方角色 | `user` |
| `text` | `string` | 是 | — | — | 留言内容 | `商品收到时已破损` |
| `evidenceUrls` | `string[]` | 是 | — | — | 举证图片 | `[]` |
| `createdAt` | `string` | 是 | ISO 8601 带时区 | — | 留言时间 | `2026-10-30T09:00:00+08:00` |

### 嵌套 ShopMessageGroup
消费组件：message-center

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `type` | `string` | 是 | — | `message.type` | 分组类型 | `trade` |
| `title` | `string` | 是 | — | — | 分组标题 | `交易消息` |
| `iconUrl` | `string` | 是 | — | — | 分组图标 | `https://picsum.photos/seed/msg-trade/80/80` |
| `unread` | `number` | 是 | 条 | — | 分组未读数 | `2` |
| `latestText` | `string` | 是 | — | — | 最新一条摘要 | `您的订单已发货` |
| `latestAt` | `string` | 是 | ISO 8601 带时区 | — | 最新一条时间 | `2026-10-30T09:00:00+08:00` |
| `items` | `ShopMessageItem[]` | 是 | — | — | 分组内消息 | `[]` |

### 嵌套 ShopRatingTag
消费组件：service-rating

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `code` | `string` | 是 | — | `service.rating.tag` | 标签 code | `attitude` |
| `text` | `string` | 是 | — | — | 标签文案 | `服务态度好` |
| `isSelected` | `boolean` | 是 | — | — | 是否选中 | `false` |

### 嵌套 ShopServiceRating
消费组件：service-rating

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `score` | `number` | 是 | 分 | — | 满意度 1–5 | `5` |
| `tags` | `ShopRatingTag[]` | 是 | — | — | 可选标签 | `[]` |
| `content` | `string` | 是 | — | — | 评价文字；空串表示未填 | `` |
| `isAnonymous` | `boolean` | 是 | — | — | 是否匿名 | `false` |

### 嵌套 ShopServiceMessage
消费组件：quick-reply

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 消息 ID | `quick-msg-1` |
| `title` | `string` | 是 | — | — | 问题标题 | `如何退换货` |
| `content` | `string` | 是 | — | — | 答案正文 | `在订单详情点击申请售后` |
| `createdAt` | `string` | 是 | ISO 8601 带时区 | — | 更新时间 | `2026-10-30T09:00:00+08:00` |
| `unread` | `number` | 是 | 条 | — | 未读数 | `0` |

### 嵌套 ShopHistoryGroup
消费组件：history

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `date` | `string` | 是 | ISO 8601 日期 | — | 分组日期 | `2026-10-30` |
| `label` | `string` | 是 | — | — | 日期文案 | `今天` |
| `items` | `ShopHistoryItem[]` | 是 | — | — | 该日足迹 | `[]` |

### 嵌套 ShopHistoryItem
消费组件：history

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 足迹 ID | `history-item-1` |
| `goodsId` | `string` | 是 | — | — | 商品 ID | `goods-88001` |
| `title` | `string` | 是 | — | — | 商品标题 | `有机山茶油 500ml` |
| `imageUrl` | `string` | 是 | — | — | 商品图 | `https://picsum.photos/seed/goods-88001/200/200` |
| `priceFen` | `number` | 是 | 分 | — | 浏览时售价 | `12800` |
| `visitedAt` | `string` | 是 | ISO 8601 带时区 | — | 浏览时间 | `2026-10-30T09:00:00+08:00` |

### 嵌套 ShopMessageItem
消费组件：message-center

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 消息 ID | `msg-center-1` |
| `type` | `string` | 是 | — | `message.type` | 消息类型 | `trade` |
| `title` | `string` | 是 | — | — | 消息标题 | `订单已发货` |
| `content` | `string` | 是 | — | — | 消息正文 | `您的订单已从怀化仓发出` |
| `status` | `string` | 是 | — | `message.status` | 读写状态 | `unread` |
| `createdAt` | `string` | 是 | ISO 8601 带时区 | — | 消息时间 | `2026-10-30T09:00:00+08:00` |
| `url` | `string` | 是 | — | — | 点击跳转地址；空串不跳转 | `/pages/shop/order-detail` |

### 嵌套 ShopQaQuestion
消费组件：qa-panel、quick-reply

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 问题 ID | `qa-1` |
| `question` | `string` | 是 | — | — | 问题正文 | `这个油适合高温炒菜吗` |
| `answer` | `string` | 是 | — | — | 答案正文；空串表示未回答 | `适合，烟点 220℃` |
| `askerName` | `string` | 是 | — | — | 提问人昵称（脱敏） | `山**客` |
| `answeredAt` | `string` | 是 | ISO 8601 带时区 | — | 回答时间；未回答为空串 | `2026-10-30T09:00:00+08:00` |
| `status` | `string` | 是 | — | `qa.status` | 问答状态 | `answered` |
| `helpfulCount` | `number` | 是 | 次 | — | 有帮助数 | `18` |

### 嵌套 ShopFavoriteItem
消费组件：favorites

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `id` | `string` | 是 | — | — | 收藏项 ID | `favorite-item-1` |
| `type` | `string` | 是 | — | `favorite.type` | 收藏类型 | `goods` |
| `targetId` | `string` | 是 | — | — | 商品或店铺 ID | `goods-88001` |
| `title` | `string` | 是 | — | — | 标题 | `有机山茶油 500ml` |
| `imageUrl` | `string` | 是 | — | — | 图片 | `https://picsum.photos/seed/goods-88001/200/200` |
| `priceFen` | `number` | 是 | 分 | — | 当前售价；店铺收藏为 0 | `12800` |
| `isInvalid` | `boolean` | 是 | — | — | 是否失效 | `false` |
| `invalidReason` | `string` | 是 | — | — | 失效原因；有效时为空串 | `` |

### 嵌套 ShopAddressRecognized
消费组件：address-recognize、delivery-range

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `name` | `string` | 是 | — | — | 解析出的收货人；失败为空串 | `刘**` |
| `phone` | `string` | 是 | — | — | 解析出的手机号；失败为空串 | `138****6688` |
| `province` | `string` | 是 | — | — | 省；失败为空串 | `湖南省` |
| `city` | `string` | 是 | — | — | 市；失败为空串 | `怀化市` |
| `district` | `string` | 是 | — | — | 区 / 县；失败为空串 | `鹤城区` |
| `street` | `string` | 是 | — | — | 街道；失败为空串 | `迎丰街道` |
| `detail` | `string` | 是 | — | — | 详细地址；失败为空串 | `迎丰中路 88 号 3 栋 2 单元 601` |
| `isSuccess` | `boolean` | 是 | — | — | 是否识别成功 | `true` |

### 嵌套 ShopInvoiceSelection
消费组件：invoice-selector、checkout

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `type` | `string` | 是 | — | `invoice.select.type` | 开票选择 | `normal` |
| `content` | `string` | 是 | — | `invoice.content` | 开票内容 | `detail` |
| `titleId` | `string` | 是 | — | — | 选中的发票抬头 ID；不开票为空串 | `title-3001` |
| `receiveInvoiceId` | `string` | 是 | — | — | 选中的收票人 ID；不开票为空串 | `receiver-3001` |
| `email` | `string` | 是 | — | — | 接收邮箱；不开票为空串 | `buyer@example.com` |

### 嵌套 ShopPayMethod
消费组件：pay-method-picker

| 字段 | 类型 | 必填 | 单位 | 枚举 | 说明 | 示例 |
|---|---|---|---|---|---|---|
| `code` | `string` | 是 | — | `order.payment.method` | 支付方式 code | `wechat` |
| `name` | `string` | 是 | — | — | 支付方式名称 | `微信支付` |
| `iconUrl` | `string` | 是 | — | — | 支付方式图标 | `https://picsum.photos/seed/pay-wechat/80/80` |
| `balanceFen` | `number` | 是 | 分 | — | 该方式可用余额；非余额支付为 0 | `0` |
| `isDisabled` | `boolean` | 是 | — | — | 是否不可选 | `false` |
| `disabledReason` | `string` | 是 | — | — | 不可选原因；可选时为空串 | `` |
| `isRecommended` | `boolean` | 是 | — | — | 是否推荐 | `true` |

## 四、B11 附录：组件入参类型（7）

> 方案 §5.4 / §6 / §8.5 用到但不在 §8.2 的 53 个嵌套类型名单内的 7 项，按 B11 裁定 ① 只进本附录、不增别名：`types.uts` 仍然 95 个别名，组件侧以 `Array<any>` / `string[]` 接收。

| 类型 | 消费组件 | 字段（类型；枚举组） | 说明 |
|---|---|---|---|
| `ShopRegion` | address（region-data 节点） | id: string；name: string；level: number；parentId: string；hasChildren: boolean；children: ShopRegion[] | 方案 §5.4「地区树」行 + §13 D4（省市区由宿主传入）；B11 裁定 ①：放附录，不进 types.uts |
| `ShopAppointmentDate` | delivery-appointment | date: string；label: string；week: string；isDisabled: boolean；slots: ShopDeliverySlot[] | 方案 §4.9 delivery-appointment 能力 + §6.8 delivery-appointment 规格；B11 裁定 ① |
| `ShopAfterSaleType` | after-sale-type-picker | type: string（after-sale.type）；title: string；description: string；isEnabled: boolean；disabledReason: string | 方案 §6.5 after-sale-type-picker 规格；B11 裁定 ① |
| `ShopAfterSaleReason` | after-sale-apply | code: string（after-sale.reason）；text: string；isEnabled: boolean | 方案 §6.5 after-sale-apply 规格（原因选择）+ §8.5 after-sale.reason；B11 裁定 ① |
| `ShopQuickReplyGroup` | quick-reply | id: string；title: string；items: ShopQaQuestion[] | 方案 §6.6 quick-reply 规格（问题分组列表）；B11 裁定 ① |
| `ShopPointsRecord` | points-center | id: string；type: string（points.record.type）；title: string；points: number；createdAt: string | 方案 §6.9 points-center 规格（明细分组）+ §8.5 points.record.type；B11 裁定 ① |
| `ShopMember.benefits 元素` | member-card | 元素：string | 方案 §6.9 member-card 规格（权益列表）；B11 裁定 ①：元素为 plain string |

## 五、口径与维护

- 本文件由 R0-C1 手工维护；任何字段增删改名必须由用户点名后改本文件，再改 JSON / Schema / `types.uts` / 组件（顺序固定）。
- 42 个实体与 53 个嵌套类型的名字逐字取方案 §8.2，不许增删改名；B11 附录 7 项不进 95 个别名。
- 类型词表只有：`string` / `number` / `boolean` / `<TypeName>` / `<TypeName>[]` / `string[]` / `number[]`；不写 `any`、不写 `?`。
- 每个实体 / 嵌套类型小节的第一行是「消费组件」，供人工查阅；自动校验以方案 §8.8 的 `x-used-by` 为准。
- 字段口径冲突与命名裁定见 `docs/04-测试与验收/实测记录/Shop-2026-10-30/C1-字典证据.md` 的「冲突与命名裁定记录」。
