生成物，手改即缺陷

# Shop 组件 Props / Events / Slots

## cu-shop-address

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `show` | `Boolean` | `false` | 否 |
| `selected` | `Array` | `(): Array<any> => []` | 否 |
| `type` | `String` | `'custom'` | 否 |
| `isShowCustomAddress` | `Boolean` | `true` | 否 |
| `existAddress` | `Array` | `(): Array<any> => []` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customAddressTitle` | `String` | `''` | 否 |
| `existAddressTitle` | `String` | `''` | 否 |
| `customAndExistTitle` | `String` | `''` | 否 |
| `height` | `Number` | `200` | 否 |
| `defaultIcon` | `String` | `''` | 否 |
| `selectedIcon` | `String` | `''` | 否 |
| `closeBtnIcon` | `String` | `''` | 否 |
| `backBtnIcon` | `String` | `''` | 否 |
| `bottom` | `Boolean` | `false` | 否 |
| `regionData` | `Array` | `(): Array<any> => []` | 否 |
| `closeOnClickOverlay` | `Boolean` | `true` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `selected` | 见组件文档 |
| `close` | 见组件文档 |
| `closeMask` | 见组件文档 |
| `switchModule` | 见组件文档 |
| `change` | 见组件文档 |
| `clickItem` | 见组件文档 |
| `tabChecked` | 见组件文档 |

### Slots

| 名称 |
|---|
| `bottom` |

## cu-shop-address-edit

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `addressInfo` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `dataMap` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `showSave` | `Boolean` | `true` | 否 |
| `showDefault` | `Boolean` | `true` | 否 |
| `buttonProps` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `addressTitle` | `String` | `''` | 否 |
| `regionData` | `Array` | `(): Array<any> => []` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `change` | 见组件文档 |
| `changeAddress` | 见组件文档 |
| `closeAddress` | 见组件文档 |
| `save` | 见组件文档 |
| `switch` | 见组件文档 |

### Slots

| 名称 |
|---|
| `bottom` |

## cu-shop-address-list

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `data` | `Array` | `(): Array<any> => []` | 否 |
| `longPress` | `Boolean` | `false` | 否 |
| `swipeEdition` | `Boolean` | `false` | 否 |
| `showBottomButton` | `Boolean` | `true` | 否 |
| `dataMapOptions` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `add` | 见组件文档 |
| `delIcon` | 见组件文档 |
| `editIcon` | 见组件文档 |
| `itemClick` | 见组件文档 |
| `clickItem` | 见组件文档 |
| `swipeDel` | 见组件文档 |
| `longCopy` | 见组件文档 |
| `longSet` | 见组件文档 |
| `longDel` | 见组件文档 |

### Slots

| 名称 |
|---|
| — |

## cu-shop-address-recognize

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `show` | `Boolean` | `false` | 否 |
| `text` | `String` | `''` | 否 |
| `parsed` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `parse` | 见组件文档 |
| `confirm` | 见组件文档 |
| `cancel` | 见组件文档 |

### Slots

| 名称 |
|---|
| `footer` |

## cu-shop-after-sale-apply

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `show` | `Boolean` | `false` | 否 |
| `order` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `type` | `String` | `'refund-only'` | 否 |
| `reasons` | `Array` | `(): Array<any> => []` | 否 |
| `maxRefundFen` | `Number` | `0` | 否 |
| `maxImages` | `Number` | `9` | 否 |
| `contact` | `String` | `''` | 否 |
| `showContact` | `Boolean` | `true` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `submit` | 见组件文档 |
| `upload` | 见组件文档 |
| `delete-image` | 见组件文档 |
| `change` | 见组件文档 |
| `retry` | 见组件文档 |

### Slots

| 名称 |
|---|
| `header` |
| `before-submit` |
| `footer` |

## cu-shop-after-sale-detail

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `detail` | `Object` | `—` | 是 |
| `steps` | `Array` | `(): Array<any> => []` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click-action` | 见组件文档 |
| `cancel` | 见组件文档 |
| `modify` | 见组件文档 |
| `contact` | 见组件文档 |
| `copy` | 见组件文档 |
| `preview` | 见组件文档 |

### Slots

| 名称 |
|---|
| `header` |
| `before-steps` |
| `after-steps` |
| `extra` |
| `footer` |

## cu-shop-after-sale-dispute

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `dispute` | `Object` | `—` | 是 |
| `messages` | `Array` | `(): Array<any> => []` | 否 |
| `canEscalate` | `Boolean` | `false` | 否 |
| `canClose` | `Boolean` | `false` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `send` | 见组件文档 |
| `escalate` | 见组件文档 |
| `close` | 见组件文档 |
| `upload` | 见组件文档 |
| `retry` | 见组件文档 |

### Slots

| 名称 |
|---|
| `header` |
| `footer` |

## cu-shop-after-sale-entry

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `order` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `actions` | `Array` | `(): Array<any> => []` | 否 |
| `maxVisible` | `Number` | `3` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |

### Slots

| 名称 |
|---|
| `default` |
| `extra` |

## cu-shop-after-sale-record

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `record` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `showGoods` | `Boolean` | `true` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |
| `click-action` | 见组件文档 |

### Slots

| 名称 |
|---|
| `footer` |
| `extra` |

## cu-shop-after-sale-type-picker

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `show` | `Boolean` | `false` | 否 |
| `order` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `types` | `Array` | `(): Array<any> => []` | 否 |
| `value` | `String` | `''` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `select` | 见组件文档 |
| `confirm` | 见组件文档 |
| `cancel` | 见组件文档 |

### Slots

| 名称 |
|---|
| — |

## cu-shop-agreement-check

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `checked` | `Boolean` | `false` | 否 |
| `agreements` | `Array` | `(): Array<any> => []` | 否 |
| `required` | `Boolean` | `true` | 否 |
| `error` | `String` | `''` | 否 |
| `disabled` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `clickLink` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |

## cu-shop-amount-summary

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `rows` | `Array` | `(): Array<any> => []` | 否 |
| `totalFen` | `Number` | `0` | 否 |
| `totalLabel` | `String` | `'合计'` | 否 |
| `showFormula` | `Boolean` | `true` | 否 |
| `emphasize` | `Boolean` | `true` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `clickRow` | 见组件文档 |
| `clickTotal` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |
| `footer` |

## cu-shop-cart-bar

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `safeAreaInsetBottom` | `Boolean` | `true` | 否 |
| `placeholder` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| — | — |

### Slots

| 名称 |
|---|
| `top` |
| `default` |

## cu-shop-cart-bar-button

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `text` | `String` | `''` | 否 |
| `type` | `String` | `'default'` | 否 |
| `size` | `String` | `'normal'` | 否 |
| `disabled` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |

### Slots

| 名称 |
|---|
| — |

## cu-shop-cart-bar-icon

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `text` | `String` | `''` | 否 |
| `icon` | `String` | `''` | 否 |
| `badge` | `Number` | `0` | 否 |
| `badgeMax` | `Number` | `99` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |

### Slots

| 名称 |
|---|
| — |

## cu-shop-cart-item

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `item` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `checked` | `Boolean` | `false` | 否 |
| `editable` | `Boolean` | `true` | 否 |
| `showSwipe` | `Boolean` | `true` | 否 |
| `maxCount` | `Number` | `0` | 否 |
| `minCount` | `Number` | `1` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `delete` | 见组件文档 |
| `click` | 见组件文档 |
| `clickSku` | 见组件文档 |

### Slots

| 名称 |
|---|
| `right` |
| `extra` |

## cu-shop-category

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `showSkuImg` | `Boolean` | `true` | 否 |
| `category` | `Array` | `(): Array<any> => []` | 否 |
| `showSecondLevelQuickNav` | `Boolean` | `false` | 否 |
| `isLeftAutoSlide` | `Boolean` | `true` | 否 |
| `isLazy` | `Boolean` | `true` | 否 |
| `loadingImg` | `String` | `''` | 否 |
| `errorImg` | `String` | `''` | 否 |
| `showPullUp` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `change` | 见组件文档 |
| `panelNavClick` | 见组件文档 |
| `panelThirdClick` | 见组件文档 |

### Slots

| 名称 |
|---|
| `pull-up` |

## cu-shop-chat-bubble

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `message` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `self` | `Boolean` | `false` | 否 |
| `showAvatar` | `Boolean` | `true` | 否 |
| `showTime` | `Boolean` | `false` | 否 |
| `maxImageWidth` | `Number` | `200` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |
| `click-image` | 见组件文档 |
| `retry` | 见组件文档 |
| `long-press` | 见组件文档 |

### Slots

| 名称 |
|---|
| `default` |
| `extra` |

## cu-shop-chat-input

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `value` | `String` | `''` | 否 |
| `placeholder` | `String` | `''` | 否 |
| `maxLength` | `Number` | `500` | 否 |
| `disabled` | `Boolean` | `false` | 否 |
| `sending` | `Boolean` | `false` | 否 |
| `showImage` | `Boolean` | `true` | 否 |
| `showEmoji` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `send` | 见组件文档 |
| `select-image` | 见组件文档 |
| `emoji` | 见组件文档 |
| `focus` | 见组件文档 |
| `blur` | 见组件文档 |

### Slots

| 名称 |
|---|
| `prefix` |
| `extra` |

## cu-shop-chat-window

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `messages` | `Array` | `(): Array<any> => []` | 否 |
| `selfId` | `String` | `'me'` | 否 |
| `serviceName` | `String` | `''` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `hasMore` | `Boolean` | `false` | 否 |
| `showInput` | `Boolean` | `true` | 否 |
| `placeholder` | `String` | `''` | 否 |
| `keyboardHeight` | `Number` | `0` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `send` | 见组件文档 |
| `load-more` | 见组件文档 |
| `retry-message` | 见组件文档 |
| `click-message` | 见组件文档 |
| `click-image` | 见组件文档 |
| `scroll` | 见组件文档 |

### Slots

| 名称 |
|---|
| `header` |
| `empty` |
| `message` |
| `input` |

## cu-shop-comment

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `type` | `String` | `'default'` | 否 |
| `imagesRows` | `String` | `'one'` | 否 |
| `lines` | `Number` | `2` | 否 |
| `videos` | `Array` | `(): Array<any> => []` | 否 |
| `images` | `Array` | `(): Array<any> => []` | 否 |
| `info` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `follow` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `operation` | `Array` | `(): Array<any> => ['reply', 'like', 'more']` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `clickOperate` | 见组件文档 |
| `click` | 见组件文档 |
| `clickImages` | 见组件文档 |
| `clickVideo` | 见组件文档 |

### Slots

| 名称 |
|---|
| `labels` |
| `shopReply` |

## cu-shop-config-provider

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `locale` | `String` | `''` | 否 |
| `currencySymbol` | `String` | `'¥'` | 否 |
| `dateFormat` | `String` | `'YYYY-MM-DD HH:mm'` | 否 |
| `defaultImage` | `String` | `''` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| — | — |

### Slots

| 名称 |
|---|
| `default` |

## cu-shop-conversation-list

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `conversations` | `Array` | `(): Array<any> => []` | 否 |
| `activeId` | `String` | `''` | 否 |
| `showSwipe` | `Boolean` | `true` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `select` | 见组件文档 |
| `delete` | 见组件文档 |
| `toggle-pin` | 见组件文档 |
| `retry` | 见组件文档 |

### Slots

| 名称 |
|---|
| `empty` |
| `item` |

## cu-shop-coupon

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `type` | `String` | `'large'` | 否 |
| `pricePosition` | `String` | `'back'` | 否 |
| `couponData` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `btnText` | `String` | `'立即领取'` | 否 |
| `isReceived` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |
| `btnClick` | 见组件文档 |

### Slots

| 名称 |
|---|
| — |

## cu-shop-coupon-picker

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `show` | `Boolean` | `false` | 否 |
| `coupons` | `Array` | `(): Array<any> => []` | 否 |
| `selectedId` | `String` | `''` | 否 |
| `bestId` | `String` | `''` | 否 |
| `onlyUsable` | `Boolean` | `false` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `select` | 见组件文档 |
| `confirm` | 见组件文档 |
| `retry` | 见组件文档 |

### Slots

| 名称 |
|---|
| `header` |
| `empty` |
| `footer` |

## cu-shop-coupon-wallet

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `coupons` | `Array` | `(): Array<any> => []` | 否 |
| `activeStatus` | `String` | `'available'` | 否 |
| `counts` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `hasMore` | `Boolean` | `false` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `change-status` | 见组件文档 |
| `use` | 见组件文档 |
| `click` | 见组件文档 |
| `load-more` | 见组件文档 |
| `retry` | 见组件文档 |

### Slots

| 名称 |
|---|
| `empty` |
| `footer` |

## cu-shop-delivery

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `show` | `Boolean` | `false` | 否 |
| `title` | `String` | `''` | 否 |
| `deliveryTypes` | `Array` | `(): Array<any> => []` | 否 |
| `deliveryTimeTitle` | `String` | `''` | 否 |
| `deliveryDateData` | `Array` | `(): Array<any> => []` | 否 |
| `buttonText` | `String` | `''` | 否 |
| `closeOnClickOverlay` | `Boolean` | `true` | 否 |
| `safeAreaInsetBottom` | `Boolean` | `true` | 否 |
| `round` | `String` | `'24rpx'` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `closeMask` | 见组件文档 |
| `close` | 见组件文档 |
| `confirm` | 见组件文档 |
| `deliveryTypeChange` | 见组件文档 |

### Slots

| 名称 |
|---|
| `title` |
| `deliveryTimeTitle` |
| `buttonText` |

## cu-shop-delivery-appointment

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `show` | `Boolean` | `false` | 否 |
| `dates` | `Array` | `(): Array<any> => []` | 否 |
| `value` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `maxDays` | `Number` | `7` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `change` | 见组件文档 |
| `confirm` | 见组件文档 |
| `cancel` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |
| `footer` |

## cu-shop-delivery-date

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `data` | `Array` | `(): Array<any> => []` | 否 |
| `activeKey` | `String` | `''` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `select` | 见组件文档 |

### Slots

| 名称 |
|---|
| — |

## cu-shop-delivery-datetime

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `data` | `Array` | `(): Array<any> => []` | 否 |
| `activeKey` | `String` | `''` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `select` | 见组件文档 |

### Slots

| 名称 |
|---|
| — |

## cu-shop-delivery-datetime-accurate

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `data` | `Array` | `(): Array<any> => []` | 否 |
| `activeKey` | `String` | `''` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `select` | 见组件文档 |

### Slots

| 名称 |
|---|
| — |

## cu-shop-delivery-range

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `address` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `deliverable` | `Boolean` | `false` | 否 |
| `feeFen` | `Number` | `0` | 否 |
| `estimateAt` | `String` | `''` | 否 |
| `reason` | `String` | `''` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `changeAddress` | 见组件文档 |
| `retry` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |

## cu-shop-delivery-tip

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `type` | `String` | `'express'` | 否 |
| `title` | `String` | `''` | 否 |
| `detail` | `String` | `''` | 否 |
| `feeFen` | `Number` | `0` | 否 |
| `estimateAt` | `String` | `''` | 否 |
| `clickable` | `Boolean` | `true` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |

## cu-shop-detail-action-bar

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `cartCount` | `Number` | `0` | 否 |
| `favorited` | `Boolean` | `false` | 否 |
| `showCart` | `Boolean` | `true` | 否 |
| `showService` | `Boolean` | `true` | 否 |
| `showShop` | `Boolean` | `true` | 否 |
| `primaryText` | `String` | `'加入购物车'` | 否 |
| `secondaryText` | `String` | `'立即购买'` | 否 |
| `disabled` | `Boolean` | `false` | 否 |
| `safeArea` | `Boolean` | `true` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `clickService` | 见组件文档 |
| `clickShop` | 见组件文档 |
| `clickFavorite` | 见组件文档 |
| `clickCart` | 见组件文档 |
| `clickPrimary` | 见组件文档 |
| `clickSecondary` | 见组件文档 |

### Slots

| 名称 |
|---|
| `prefix` |
| `extra` |

## cu-shop-ecard

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `chooseText` | `String` | `'请选择电子卡面值'` | 否 |
| `suffix` | `String` | `'¥'` | 否 |
| `otherValueText` | `String` | `'其它面值'` | 否 |
| `dataList` | `Array` | `(): Array<any> => []` | 否 |
| `cardAmountMin` | `Number` | `1` | 否 |
| `cardAmountMax` | `Number` | `9999` | 否 |
| `placeholder` | `String` | `'请输入1-9999整数'` | 否 |
| `rowNum` | `Number` | `2` | 否 |
| `min` | `Number` | `1` | 否 |
| `max` | `Number` | `99` | 否 |
| `step` | `Number` | `1` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `change` | 见组件文档 |
| `changeInput` | 见组件文档 |
| `changeStep` | 见组件文档 |
| `inputChange` | 见组件文档 |

### Slots

| 名称 |
|---|
| — |

## cu-shop-favorites

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `items` | `Array` | `(): Array<any> => []` | 否 |
| `type` | `String` | `'goods'` | 否 |
| `editing` | `Boolean` | `false` | 否 |
| `selectedIds` | `Array` | `(): Array<any> => []` | 否 |
| `hasMore` | `Boolean` | `false` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `change-type` | 见组件文档 |
| `cancel` | 见组件文档 |
| `batch-cancel` | 见组件文档 |
| `click` | 见组件文档 |
| `load-more` | 见组件文档 |

### Slots

| 名称 |
|---|
| `empty` |
| `footer` |

## cu-shop-goods-card

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `goods` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `title` | `String` | `''` | 否 |
| `price` | `String` | `''` | 否 |
| `shopName` | `String` | `''` | 否 |
| `showType` | `String` | `'full-line'` | 否 |
| `titleLines` | `Number` | `2` | 否 |
| `imgTag` | `String` | `''` | 否 |
| `titleTag` | `String` | `''` | 否 |
| `isNeedPrice` | `Boolean` | `true` | 否 |
| `imgTagDirection` | `String` | `'top-left'` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |
| `clickShop` | 见组件文档 |

### Slots

| 名称 |
|---|
| `cover` |
| `info` |
| `promotion` |
| `price-after` |
| `tags` |
| `bottom` |

## cu-shop-goods-filter

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `visible` | `Boolean` | `false` | 否 |
| `confirmText` | `String` | `''` | 否 |
| `resetText` | `String` | `''` | 否 |
| `priceRangeTitle` | `String` | `''` | 否 |
| `addressTitle` | `String` | `''` | 否 |
| `selectedAddress` | `String` | `''` | 否 |
| `resetDisable` | `Boolean` | `false` | 否 |
| `priceRanges` | `Array` | `(): Array<any> => []` | 否 |
| `filterAttrs` | `Array` | `(): Array<any> => []` | 否 |
| `goodsAttrs` | `Array` | `(): Array<any> => []` | 否 |
| `selectedSpecShow` | `Boolean` | `true` | 否 |
| `maxLine` | `Number` | `2` | 否 |
| `icon` | `String` | `'⌄'` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `close` | 见组件文档 |
| `reset` | 见组件文档 |
| `confirm` | 见组件文档 |
| `clickAddress` | 见组件文档 |
| `selectedAttrs` | 见组件文档 |
| `selectedPrice` | 见组件文档 |
| `select` | 见组件文档 |

### Slots

| 名称 |
|---|
| `bottom` |

## cu-shop-goods-gallery

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `media` | `Array` | `(): Array<any> => []` | 否 |
| `current` | `Number` | `0` | 否 |
| `autoplay` | `Boolean` | `true` | 否 |
| `interval` | `Number` | `3000` | 否 |
| `showIndex` | `Boolean` | `true` | 否 |
| `showIndicator` | `Boolean` | `true` | 否 |
| `height` | `Number` | `0` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |
| `preview` | 见组件文档 |
| `play` | 见组件文档 |

### Slots

| 名称 |
|---|
| `overlay` |

## cu-shop-goods-params

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `groups` | `Array` | `(): Array<any> => []` | 否 |
| `maxVisible` | `Number` | `6` | 否 |
| `expandable` | `Boolean` | `true` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `expand` | 见组件文档 |
| `copy` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |

## cu-shop-history

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `groups` | `Array` | `(): Array<any> => []` | 否 |
| `editing` | `Boolean` | `false` | 否 |
| `selectedIds` | `Array` | `(): Array<any> => []` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `clear` | 见组件文档 |
| `delete` | 见组件文档 |
| `click` | 见组件文档 |

### Slots

| 名称 |
|---|
| `empty` |
| `footer` |

## cu-shop-install-appointment

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `show` | `Boolean` | `false` | 否 |
| `dates` | `Array` | `(): Array<any> => []` | 否 |
| `value` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `address` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `contact` | `String` | `''` | 否 |
| `remark` | `String` | `''` | 否 |
| `appointmentId` | `String` | `''` | 否 |
| `submitting` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `change` | 见组件文档 |
| `submit` | 见组件文档 |
| `cancel` | 见组件文档 |

### Slots

| 名称 |
|---|
| `header` |
| `footer` |

## cu-shop-invoice-detail

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `invoice` | `Object` | `—` | 是 |
| `showActions` | `Boolean` | `true` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `resend` | 见组件文档 |
| `download` | 见组件文档 |
| `copy` | 见组件文档 |

### Slots

| 名称 |
|---|
| `header` |
| `footer` |

## cu-shop-invoice-selector

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `value` | `Object` | `(): UTSJSONObject => ({ type: 'none', content: 'detail', titleId: '', receiveInvoiceId: '', email: '' })` | 否 |
| `titles` | `Array` | `(): Array<any> => []` | 否 |
| `receives` | `Array` | `(): Array<any> => []` | 否 |
| `contents` | `Array` | `(): Array<any> => ['商品明细']` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click-title` | 见组件文档 |
| `click-receive` | 见组件文档 |
| `submit` | 见组件文档 |

### Slots

| 名称 |
|---|
| `header` |
| `footer` |

## cu-shop-invoice-title-edit

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `invoiceType` | `String` | `'special'` | 否 |
| `data` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `submitButtonText` | `String` | `''` | 否 |
| `titleType` | `String` | `''` | 否 |
| `buttonType` | `String` | `'primary'` | 否 |
| `buttonSize` | `String` | `'normal'` | 否 |
| `buttonDisabled` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `input` | 见组件文档 |
| `submit` | 见组件文档 |

### Slots

| 名称 |
|---|
| `bottom` |

## cu-shop-invoice-title-list

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `data` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `type` | `String` | `''` | 否 |
| `status` | `String` | `''` | 否 |
| `selected` | `Boolean` | `false` | 否 |
| `isDefault` | `Boolean` | `false` | 否 |
| `isEdit` | `Boolean` | `true` | 否 |
| `isDelete` | `Boolean` | `true` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |
| `delete` | 见组件文档 |
| `edit` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |

## cu-shop-leave-message

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `show` | `Boolean` | `false` | 否 |
| `phone` | `String` | `''` | 否 |
| `maxLength` | `Number` | `200` | 否 |
| `submitting` | `Boolean` | `false` | 否 |
| `success` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `submit` | 见组件文档 |
| `change` | 见组件文档 |
| `cancel` | 见组件文档 |

### Slots

| 名称 |
|---|
| `header` |
| `footer` |

## cu-shop-login

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `logo` | `String` | `''` | 否 |
| `title` | `String` | `''` | 否 |
| `formParams` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `loginType` | `String` | `'verify'` | 否 |
| `loginButtonDisable` | `Boolean` | `true` | 否 |
| `loginButtonText` | `String` | `'登录'` | 否 |
| `hasForgetPassWord` | `Boolean` | `true` | 否 |
| `showErrorType` | `String` | `'toast'` | 否 |
| `toastErrorText` | `String` | `''` | 否 |
| `hasHidePwd` | `Boolean` | `true` | 否 |
| `isGetCode` | `Boolean` | `false` | 否 |
| `countDownTime` | `Number` | `60` | 否 |
| `isHideSwitchBtn` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `inputChange` | 见组件文档 |
| `loginBtnClick` | 见组件文档 |
| `verifyBtnClick` | 见组件文档 |
| `forgetBtnClick` | 见组件文档 |
| `inputClear` | 见组件文档 |
| `loginTypeClick` | 见组件文档 |

### Slots

| 名称 |
|---|
| `input` |
| `protocol-text` |
| `bottom` |

## cu-shop-logistics-card

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `logistics` | `Object` | `—` | 是 |
| `showAll` | `Boolean` | `true` | 否 |
| `copyable` | `Boolean` | `true` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |
| `clickAll` | 见组件文档 |
| `copy` | 见组件文档 |
| `call` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |
| `footer` |

## cu-shop-logistics-timeline

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `nodes` | `Array` | `(): Array<any> => []` | 否 |
| `currentIndex` | `Number` | `0` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `error` | `String` | `''` | 否 |
| `showCall` | `Boolean` | `false` | 否 |
| `phone` | `String` | `''` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `retry` | 见组件文档 |
| `call` | 见组件文档 |
| `copy` | 见组件文档 |
| `clickNode` | 见组件文档 |

### Slots

| 名称 |
|---|
| `empty` |
| `node` |
| `footer` |

## cu-shop-member-card

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `member` | `Object` | `(): UTSJSONObject => ({})` | 是 |
| `showBenefits` | `Boolean` | `true` | 否 |
| `showUpgrade` | `Boolean` | `true` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click-benefit` | 见组件文档 |
| `click-upgrade` | 见组件文档 |
| `click-renew` | 见组件文档 |

### Slots

| 名称 |
|---|
| `background` |
| `extra` |

## cu-shop-message-center

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `groups` | `Array` | `(): Array<any> => []` | 否 |
| `unreadTotal` | `Number` | `0` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click-group` | 见组件文档 |
| `click-message` | 见组件文档 |
| `read-all` | 见组件文档 |

### Slots

| 名称 |
|---|
| `header` |
| `empty` |

## cu-shop-order-cancel-panel

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `show` | `Boolean` | `false` | 否 |
| `popupTitle` | `String` | `''` | 否 |
| `closeOnClickOverlay` | `Boolean` | `true` | 否 |
| `round` | `String` | `'24rpx'` | 否 |
| `height` | `String` | `''` | 否 |
| `safeAreaInsetBottom` | `Boolean` | `true` | 否 |
| `warmTips` | `Array` | `(): Array<any> => []` | 否 |
| `cancelReason` | `Array` | `(): Array<any> => []` | 否 |
| `canCancelReason` | `Boolean` | `false` | 否 |
| `reasonTitle` | `String` | `''` | 否 |
| `submitText` | `String` | `''` | 否 |
| `tipsTitle` | `String` | `''` | 否 |
| `checkboxType` | `String` | `'back'` | 否 |
| `showBtntips` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `close` | 见组件文档 |
| `submitBtn` | 见组件文档 |

### Slots

| 名称 |
|---|
| — |

## cu-shop-order-card

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `order` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `showActions` | `Boolean` | `true` | 否 |
| `actions` | `Array` | `(): Array<any> => []` | 否 |
| `collapseAfter` | `Number` | `3` | 否 |
| `countdown` | `Number` | `0` | 否 |
| `clickable` | `Boolean` | `true` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |
| `clickItem` | 见组件文档 |
| `clickAction` | 见组件文档 |
| `countdownFinish` | 见组件文档 |

### Slots

| 名称 |
|---|
| `header` |
| `items` |
| `footer` |
| `action` |

## cu-shop-order-detail-header

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `status` | `String` | `''` | 否 |
| `statusText` | `String` | `''` | 否 |
| `subtitle` | `String` | `''` | 否 |
| `countdownMs` | `Number` | `0` | 否 |
| `theme` | `String` | `'primary'` | 否 |
| `showProgress` | `Boolean` | `true` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `countdownFinish` | 见组件文档 |
| `clickProgress` | 见组件文档 |

### Slots

| 名称 |
|---|
| `icon` |
| `extra` |

## cu-shop-order-goods-preview

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `items` | `Array` | `(): Array<any> => []` | 否 |
| `maxVisible` | `Number` | `1` | 否 |
| `totalCount` | `Number` | `0` | 否 |
| `totalFen` | `Number` | `0` | 否 |
| `expandable` | `Boolean` | `true` | 否 |
| `showMore` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `expand` | 见组件文档 |
| `clickItem` | 见组件文档 |
| `clickMore` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |

## cu-shop-order-progress

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `nodes` | `Array` | `(): Array<any> => []` | 否 |
| `current` | `Number` | `0` | 否 |
| `vertical` | `Boolean` | `false` | 否 |
| `showTime` | `Boolean` | `true` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `clickNode` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |
| `footer` |

## cu-shop-order-remark

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `show` | `Boolean` | `false` | 否 |
| `closeOnClickOverlay` | `Boolean` | `true` | 否 |
| `maxLength` | `Number` | `50` | 否 |
| `placeholderText` | `String` | `''` | 否 |
| `title` | `String` | `''` | 否 |
| `tagTitle` | `String` | `''` | 否 |
| `remark` | `String` | `''` | 否 |
| `submitText` | `String` | `''` | 否 |
| `recommendTags` | `Array` | `(): Array<any> => []` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `clickOverlay` | 见组件文档 |
| `close` | 见组件文档 |
| `open` | 见组件文档 |
| `change` | 见组件文档 |
| `clickTag` | 见组件文档 |
| `submit` | 见组件文档 |

### Slots

| 名称 |
|---|
| `title` |
| `tagTitle` |

## cu-shop-pay-method-picker

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `methods` | `Array` | `(): Array<any> => []` | 否 |
| `value` | `String` | `''` | 否 |
| `amountFen` | `Number` | `0` | 否 |
| `showAgreement` | `Boolean` | `true` | 否 |
| `agreed` | `Boolean` | `false` | 否 |
| `submitting` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `submit` | 见组件文档 |
| `clickAgreement` | 见组件文档 |

### Slots

| 名称 |
|---|
| `header` |
| `footer` |

## cu-shop-pickup-point

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `points` | `Array` | `(): Array<any> => []` | 否 |
| `selectedId` | `String` | `''` | 否 |
| `showDistance` | `Boolean` | `true` | 否 |
| `showPhone` | `Boolean` | `true` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `select` | 见组件文档 |
| `call` | 见组件文档 |
| `navigate` | 见组件文档 |
| `retry` | 见组件文档 |

### Slots

| 名称 |
|---|
| `empty` |
| `item` |

## cu-shop-points-center

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `balance` | `Number` | `0` | 否 |
| `expiring` | `Number` | `0` | 否 |
| `expiringAt` | `String` | `''` | 否 |
| `records` | `Array` | `(): Array<any> => []` | 否 |
| `activeType` | `String` | `''` | 否 |
| `hasMore` | `Boolean` | `false` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `change-type` | 见组件文档 |
| `load-more` | 见组件文档 |
| `click-record` | 见组件文档 |
| `retry` | 见组件文档 |

### Slots

| 名称 |
|---|
| `header` |
| `empty` |

## cu-shop-points-row

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `availablePoints` | `Number` | `0` | 否 |
| `points` | `Number` | `0` | 否 |
| `maxPoints` | `Number` | `0` | 否 |
| `deductFen` | `Number` | `0` | 否 |
| `enabled` | `Boolean` | `false` | 否 |
| `showDetail` | `Boolean` | `true` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `clickDetail` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |

## cu-shop-price-block

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `priceFen` | `Number` | `0` | 否 |
| `originPriceFen` | `Number` | `0` | 否 |
| `memberPriceFen` | `Number` | `0` | 否 |
| `installment` | `Object` | `(): UTSJSONObject => ({ periods: 0, amountFen: 0, feeFen: 0, text: '' })` | 否 |
| `size` | `String` | `'md'` | 否 |
| `prefix` | `String` | `''` | 否 |
| `suffix` | `String` | `''` | 否 |
| `showSymbol` | `Boolean` | `true` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |

### Slots

| 名称 |
|---|
| `prefix` |
| `suffix` |

## cu-shop-product-feed

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `data` | `Array` | `(): Array<any> => []` | 否 |
| `itemKey` | `String` | `'id'` | 否 |
| `openInfiniteloading` | `Boolean` | `true` | 否 |
| `initProductNum` | `Number` | `6` | 否 |
| `col` | `Number` | `2` | 否 |
| `padding` | `String` | `'10px'` | 否 |
| `borderRadius` | `String` | `'8px'` | 否 |
| `imgUrl` | `String` | `''` | 否 |
| `imgWidth` | `String` | `'150px'` | 否 |
| `imgHeight` | `String` | `'150px'` | 否 |
| `isImageLazy` | `Boolean` | `true` | 否 |
| `loadingImg` | `String` | `''` | 否 |
| `errorImg` | `String` | `''` | 否 |
| `hasMore` | `Boolean` | `false` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |
| `imageClick` | 见组件文档 |
| `loadMore` | 见组件文档 |
| `refresh` | 见组件文档 |
| `scrollChange` | 见组件文档 |

### Slots

| 名称 |
|---|
| `img-tag` |
| `product` |

## cu-shop-promotion-bar

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `promotions` | `Array` | `(): Array<any> => []` | 否 |
| `maxVisible` | `Number` | `3` | 否 |
| `expandable` | `Boolean` | `true` | 否 |
| `showIcon` | `Boolean` | `true` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |
| `expand` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |

## cu-shop-qa-panel

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `questions` | `Array` | `(): Array<any> => []` | 否 |
| `hasMore` | `Boolean` | `false` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `showAsk` | `Boolean` | `true` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `expand` | 见组件文档 |
| `ask` | 见组件文档 |
| `loadMore` | 见组件文档 |
| `useful` | 见组件文档 |
| `retry` | 见组件文档 |

### Slots

| 名称 |
|---|
| `empty` |
| `footer` |

## cu-shop-quick-enter

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `columns` | `Number` | `5` | 否 |
| `rows` | `Number` | `2` | 否 |
| `data` | `Array` | `(): Array<any> => []` | 否 |
| `slideMode` | `String` | `'swiper'` | 否 |
| `iconWidth` | `Number` | `30` | 否 |
| `iconHeight` | `Number` | `30` | 否 |
| `indicatorVisible` | `Boolean` | `false` | 否 |
| `indicatorBgColor` | `String` | `'rgba(0, 0, 0, 0.2)'` | 否 |
| `indicatorActiveColor` | `String` | `'#fa2c19'` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |

### Slots

| 名称 |
|---|
| `icon` |
| `icon` |

## cu-shop-quick-reply

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `groups` | `Array` | `(): Array<any> => []` | 否 |
| `expandedId` | `String` | `''` | 否 |
| `showTransfer` | `Boolean` | `true` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `select` | 见组件文档 |
| `toggle` | 见组件文档 |
| `transfer` | 见组件文档 |

### Slots

| 名称 |
|---|
| `empty` |
| `footer` |

## cu-shop-receipt-card

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `receiver` | `String` | `''` | 否 |
| `phone` | `String` | `''` | 否 |
| `address` | `String` | `''` | 否 |
| `expectTime` | `String` | `''` | 否 |
| `status` | `String` | `'pending'` | 否 |
| `showConfirm` | `Boolean` | `true` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `confirm` | 见组件文档 |
| `clickAddress` | 见组件文档 |
| `clickLogistics` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |
| `footer` |

## cu-shop-receive-invoice-edit

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `invoiceInfo` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `data` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `regionData` | `Array` | `(): Array<any> => []` | 否 |
| `regionIds` | `Array` | `(): Array<any> => []` | 否 |
| `buttonType` | `String` | `'danger'` | 否 |
| `buttonSize` | `String` | `'normal'` | 否 |
| `buttonDisabled` | `Boolean` | `false` | 否 |
| `buttonText` | `String` | `''` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `change` | 见组件文档 |
| `addressChange` | 见组件文档 |
| `addressClose` | 见组件文档 |
| `save` | 见组件文档 |

### Slots

| 名称 |
|---|
| — |

## cu-shop-receive-invoice-list

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `defaultValue` | `String` | `''` | 否 |
| `list` | `Array` | `(): Array<any> => []` | 否 |
| `enableDelete` | `Boolean` | `false` | 否 |
| `showDefault` | `Boolean` | `true` | 否 |
| `showEdit` | `Boolean` | `true` | 否 |
| `showExtends` | `Boolean` | `true` | 否 |
| `showAddress` | `Boolean` | `true` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `edit` | 见组件文档 |
| `selected` | 见组件文档 |
| `delete` | 见组件文档 |

### Slots

| 名称 |
|---|
| `edit` |

## cu-shop-refund-summary

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `goodsFen` | `Number` | `0` | 否 |
| `freightFen` | `Number` | `0` | 否 |
| `discountFen` | `Number` | `0` | 否 |
| `refundedFen` | `Number` | `0` | 否 |
| `refundableFen` | `Number` | `0` | 否 |
| `refundFen` | `Number` | `0` | 否 |
| `showFormula` | `Boolean` | `true` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| — | — |

### Slots

| 名称 |
|---|
| `extra` |

## cu-shop-result-page

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `status` | `String` | `'success'` | 否 |
| `title` | `String` | `''` | 否 |
| `description` | `String` | `''` | 否 |
| `details` | `Array` | `(): Array<any> => []` | 否 |
| `primaryText` | `String` | `''` | 否 |
| `secondaryText` | `String` | `''` | 否 |
| `theme` | `String` | `''` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `primary` | 见组件文档 |
| `secondary` | 见组件文档 |
| `clickDetail` | 见组件文档 |
| `copy` | 见组件文档 |

### Slots

| 名称 |
|---|
| `icon` |
| `extra` |
| `footer` |

## cu-shop-return-logistics-form

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `show` | `Boolean` | `false` | 否 |
| `carriers` | `Array` | `(): Array<any> => []` | 否 |
| `value` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `maxImages` | `Number` | `6` | 否 |
| `images` | `Array` | `(): Array<any> => []` | 否 |
| `submitting` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `change` | 见组件文档 |
| `submit` | 见组件文档 |
| `upload` | 见组件文档 |
| `delete-image` | 见组件文档 |
| `cancel` | 见组件文档 |

### Slots

| 名称 |
|---|
| `header` |
| `footer` |

## cu-shop-review-detail

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `review` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `showGoods` | `Boolean` | `true` | 否 |
| `showReply` | `Boolean` | `true` | 否 |
| `likeable` | `Boolean` | `true` | 否 |
| `liked` | `Boolean` | `false` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `clickImage` | 见组件文档 |
| `like` | 见组件文档 |
| `reply` | 见组件文档 |
| `clickGoods` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |
| `footer` |

## cu-shop-review-form

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `show` | `Boolean` | `false` | 否 |
| `orderItem` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `score` | `Number` | `5` | 否 |
| `maxImages` | `Number` | `9` | 否 |
| `maxLength` | `Number` | `500` | 否 |
| `anonymous` | `Boolean` | `false` | 否 |
| `submitting` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `submit` | 见组件文档 |
| `upload` | 见组件文档 |
| `deleteImage` | 见组件文档 |
| `change` | 见组件文档 |

### Slots

| 名称 |
|---|
| `header` |
| `before-submit` |
| `footer` |

## cu-shop-review-summary

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `summary` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `tags` | `Array` | `(): Array<any> => []` | 否 |
| `activeTag` | `String` | `''` | 否 |
| `showTags` | `Boolean` | `true` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `clickTag` | 见组件文档 |
| `clickAll` | 见组件文档 |
| `clickReview` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |

## cu-shop-scroll-row

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `showMask` | `Boolean` | `true` | 否 |
| `maskPosition` | `String` | `'right'` | 否 |
| `maskShadowType` | `String` | `'triangle'` | 否 |
| `maskWidth` | `String` | `'100px'` | 否 |
| `maskDistance` | `String` | `'0px'` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `clickMask` | 见组件文档 |
| `scrollRight` | 见组件文档 |
| `scrollChange` | 见组件文档 |

### Slots

| 名称 |
|---|
| `mask` |
| `default` |
| `mask` |

## cu-shop-search-history

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `recentSearchData` | `Array` | `(): Array<any> => []` | 否 |
| `searchDiscoverData` | `Array` | `(): Array<any> => []` | 否 |
| `recentSearchText` | `String` | `''` | 否 |
| `searchDiscoverText` | `String` | `''` | 否 |
| `keyword` | `String` | `''` | 否 |
| `noDiscoverDataText` | `String` | `''` | 否 |
| `deleteType` | `String` | `'all'` | 否 |
| `recentSearchCollapse` | `Boolean` | `true` | 否 |
| `backText` | `String` | `'‹'` | 否 |
| `backUrl` | `String` | `''` | 否 |
| `deleteText` | `String` | `'✕'` | 否 |
| `deleteUrl` | `String` | `''` | 否 |
| `openEyeText` | `String` | `'◉'` | 否 |
| `openEyeUrl` | `String` | `''` | 否 |
| `closeEyeText` | `String` | `'◎'` | 否 |
| `closeEyeUrl` | `String` | `''` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `clickSearchButton` | 见组件文档 |
| `clickBackIcon` | 见组件文档 |
| `clickSearchItem` | 见组件文档 |
| `clickRightInIcon` | 见组件文档 |
| `searchBarChange` | 见组件文档 |
| `delete` | 见组件文档 |
| `deleteSingle` | 见组件文档 |
| `refresh` | 见组件文档 |

### Slots

| 名称 |
|---|
| `back` |
| `delete` |
| `openEye` |
| `closeEye` |

## cu-shop-search-suggest

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `keyword` | `String` | `''` | 否 |
| `suggests` | `Array` | `(): Array<any> => []` | 否 |
| `showHistory` | `Boolean` | `true` | 否 |
| `showHot` | `Boolean` | `true` | 否 |
| `maxHistory` | `Number` | `10` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `select` | 见组件文档 |
| `clearHistory` | 见组件文档 |
| `cancel` | 见组件文档 |

### Slots

| 名称 |
|---|
| `empty` |
| `footer` |

## cu-shop-service-card

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `shopName` | `String` | `''` | 否 |
| `serviceType` | `String` | `'online'` | 否 |
| `status` | `String` | `'online'` | 否 |
| `onlineTime` | `String` | `''` | 否 |
| `queueCount` | `Number` | `0` | 否 |
| `phone` | `String` | `''` | 否 |
| `avatar` | `String` | `''` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |
| `call` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |

## cu-shop-service-promise

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `promises` | `Array` | `(): Array<any> => []` | 否 |
| `maxVisible` | `Number` | `4` | 否 |
| `showDetail` | `Boolean` | `true` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |
| `more` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |

## cu-shop-service-rating

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `show` | `Boolean` | `false` | 否 |
| `score` | `Number` | `5` | 否 |
| `tags` | `Array` | `(): Array<any> => []` | 否 |
| `selectedTags` | `Array` | `(): Array<any> => []` | 否 |
| `maxLength` | `Number` | `200` | 否 |
| `anonymous` | `Boolean` | `false` | 否 |
| `submitting` | `Boolean` | `false` | 否 |
| `readonly` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `submit` | 见组件文档 |
| `cancel` | 见组件文档 |

### Slots

| 名称 |
|---|
| `header` |

## cu-shop-settle-bar

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `totalFen` | `Number` | `0` | 否 |
| `totalText` | `String` | `'合计'` | 否 |
| `totalAlign` | `String` | `'right'` | 否 |
| `settleButtonText` | `String` | `'去结算'` | 否 |
| `disabled` | `Boolean` | `false` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `safeAreaInsetBottom` | `Boolean` | `true` | 否 |
| `placeholder` | `Boolean` | `false` | 否 |
| `settleCount` | `Number` | `0` | 否 |
| `showZero` | `Boolean` | `true` | 否 |
| `noCount` | `Boolean` | `false` | 否 |
| `isCheckedAll` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `clickButton` | 见组件文档 |
| `selectAll` | 见组件文档 |

### Slots

| 名称 |
|---|
| `tip` |
| `prefix` |
| `total` |
| `extra` |
| `button` |
| `footer` |

## cu-shop-shop-card

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `shop` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `showFollow` | `Boolean` | `true` | 否 |
| `followed` | `Boolean` | `false` | 否 |
| `showStats` | `Boolean` | `true` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click` | 见组件文档 |
| `follow` | 见组件文档 |
| `enter` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |
| `right` |

## cu-shop-sku

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `visible` | `Boolean` | `false` | 否 |
| `goods` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `sku` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `stepperMax` | `Number` | `99999` | 否 |
| `stepperMin` | `Number` | `1` | 否 |
| `stepperTitle` | `String` | `''` | 否 |
| `btnOptions` | `Array` | `(): Array<any> => ['confirm']` | 否 |
| `btnExtraText` | `String` | `''` | 否 |
| `buyText` | `String` | `''` | 否 |
| `addCartText` | `String` | `''` | 否 |
| `confirmText` | `String` | `''` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `clickBtnOperate` | 见组件文档 |
| `close` | 见组件文档 |
| `clickCloseIcon` | 见组件文档 |
| `clickOverlay` | 见组件文档 |
| `selectSku` | 见组件文档 |
| `add` | 见组件文档 |
| `reduce` | 见组件文档 |
| `changeStepper` | 见组件文档 |
| `overLimit` | 见组件文档 |

### Slots

| 名称 |
|---|
| `header` |
| `select` |
| `stepper` |
| `stepper-extra` |
| `operate` |

## cu-shop-sort-bar

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `value` | `String` | `'default'` | 否 |
| `priceOrder` | `String` | `''` | 否 |
| `showFilter` | `Boolean` | `true` | 否 |
| `filterActive` | `Boolean` | `false` | 否 |
| `filterCount` | `Number` | `0` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `clickFilter` | 见组件文档 |

### Slots

| 名称 |
|---|
| `left` |
| `right` |

## cu-shop-user-header

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `user` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `loggedIn` | `Boolean` | `false` | 否 |
| `orderEntries` | `Array` | `(): Array<any> => []` | 否 |
| `showMember` | `Boolean` | `true` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `click-login` | 见组件文档 |
| `click-avatar` | 见组件文档 |
| `click-order` | 见组件文档 |
| `click-member` | 见组件文档 |
| `click-setting` | 见组件文档 |

### Slots

| 名称 |
|---|
| `background` |
| `extra` |

## cu-shop-verify-code

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `code` | `String` | `''` | 否 |
| `qrUrl` | `String` | `''` | 否 |
| `status` | `String` | `'valid'` | 否 |
| `expiresAt` | `Number` | `0` | 否 |
| `brightnessTip` | `Boolean` | `true` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `refresh` | 见组件文档 |
| `copy` | 见组件文档 |
| `click` | 见组件文档 |
| `expired` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |
| `footer` |

## cu-shop-wallet-card

### Props

| 名称 | 类型 | 默认 | 必填 |
|---|---|---|---|
| `balanceFen` | `Number` | `0` | 否 |
| `frozenFen` | `Number` | `0` | 否 |
| `showRecharge` | `Boolean` | `true` | 否 |
| `showDetail` | `Boolean` | `true` | 否 |
| `loading` | `Boolean` | `false` | 否 |
| `customStyle` | `Object` | `(): UTSJSONObject => ({})` | 否 |
| `customClass` | `String` | `''` | 否 |
| `url` | `String` | `''` | 否 |
| `linkType` | `String` | `'navigateTo'` | 否 |

### Events

| 名称 | 载荷 |
|---|---|
| `recharge` | 见组件文档 |
| `click-detail` | 见组件文档 |

### Slots

| 名称 |
|---|
| `extra` |
| `footer` |
