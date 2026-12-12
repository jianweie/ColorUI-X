生成物，手改即缺陷

# 地址编辑 限制

- 表单数据受控回填：`addressInfo` 变化会重置表单与报错，组件不自行拉取地址详情。
- 保存前逐项校验姓名 / 手机号 / 地区 / 详细地址，不通过时不发 `save`，错误在行内提示。
- 保存载荷只出 `region` 文本与 `regionIds`，不拆省市区街；需要逐段时由宿主持 `regionData` 反查。
- 地区选择复用 `cu-cascader`，取消只发 `closeAddress`，不回填。
- 单项输入只发 `change { value, tag }`，不做防抖与格式化。
- `url` / `linkType` 为契约透传字段，本件未接线。
- 不请求接口、不持久化、不弹 toast。

---

# 地址列表 限制

- `dataMapOptions` 只认 `id` / `name` / `tel` / `region` / `detail` 五个 key，其余键忽略。
- 地区文本优先取 `region` 字段，缺省由 `formatAddress` 拼省市区街；电话优先取 `tel`，缺省读 `phone`。
- 行内删除、左滑删除与长按删除都先弹 `cu-modal` 二次确认，确认后才发对应事件。
- 行点击同时发 `itemClick` 与 `clickItem`，载荷相同。
- 长按菜单仅在 `longPress=true` 时可用；滑动删除复用 `cu-swipe-action`。
- 标签只识别 `home` / `company` / `school` / `other` 四值，其余原样不显示。
- `url` / `linkType` 为契约透传字段，本件未接线。
- 不请求接口、不持久化、不弹 toast。

---

# 地址智能识别 限制

- 解析在宿主侧完成：组件只发 `parse { text }`，不内置地址解析规则。
- `parsed` 为空对象时不显示失败；非空且 `isSuccess=false` 时提示失败，原文保留。
- `parsed` 变化会覆盖预览表单；预览逐项修改不发事件，统一由 `confirm` 输出八字段。
- 确认不受校验拦截：预览全空也发 `confirm`，`isSuccess` 如实为 `false`。
- 粘贴文本上限 500 字，由文本域计数展示。
- 弹层显隐受控：组件只发 `update:show=false` 与 `cancel`。
- `url` / `linkType` 为契约透传字段，本件未接线。
- 不请求接口、不持久化、不弹 toast。

---

# 地址选择 限制

- 弹层显隐受控：`show` 由宿主传入，组件只发 `close` / `closeMask`，不自行关闭。
- 地区数据由宿主传入，组件不内置省市区；`clickItem` 只发事件，不回查接口。
- `selected` 变化会重置内部下钻路径；`type` 变化会切换模式。
- `elevator` 模式为四列同屏（电梯式），列高由 `height`（px）控制；不受支持的首字母索引未实现。
- 遮罩点击仅在 `closeOnClickOverlay=true` 时先发 `close` 再发 `closeMask { closeWay: 'mask' }`；关闭按钮发 `closeMask { closeWay: 'cross' }` 与 `close`。
- `defaultIcon` / `selectedIcon` / `closeBtnIcon` / `backBtnIcon` 四条图标名声明未消费（基础件无 `cu-icon`）。
- `url` / `linkType` 为契约透传字段，本件未接线。
- 不请求接口、不持久化、不弹 toast。

---

# 售后申请表单 限制

- 不支持选择售后类型：`type` 仅用于展示，切换类型由宿主换 prop。
- 不处理图片上传与 URL 回填：`upload` 只 emit 选图结果，契约 8 个 props 面没有 `images` 入口。
- 仅接收 `cu-upload` 的选图结果，不支持视频、文件等其它凭证类型。
- 仅做组件内四类校验，不做接口级幂等、库存与售后期限校验。
- 不支持网络与本地持久化：不请求接口、不持久化、不弹 toast；错误只在字段下方就地显示。
- 不支持重复提交保护：没有 `submitting` prop，幂等键由宿主在 `submit` 后自行处理。

---

# 售后详情 限制

- 进度节点元素按字典 `ShopAfterSaleNode`（`{ code, title, text, createdAt }`），方案 §6.5 写的 `ShopAfterSaleStep` 不在 §8.2，已登记台账。
- 只有 `steps` 为空才按 `status` 推导节点；不支持自定义节点图标、任意分支与横向时间线。
- 协商记录取 `detail.steps` 倒序，没有独立协商表；「查看全部 / 收起」只在本组件内展开，不跳页、不拉接口。
- 举证只发 `preview { images, index }`，不调 `uni.previewImage`；单号、电话、运单号只发 `copy { text, field }`，不写剪贴板。
- 动作只按 `status` 推导（`pending` → 撤销；`pending` / `approved` → 修改；联系客服恒在），不判断售后期限与 `reasonCode`。
- 不请求接口、不持久化、不弹轻提示。

---

# 售后纠纷协商 限制

- 消息凭证读 `evidenceUrls`，同时兼容方案里的 `images` 字段名；每条最多展示 9 张，只展示不发预览事件。
- 草稿凭证只存在组件内部（无 `images` prop），随 `send { text, images }` 带出；宿主上传后的回填接口本件不提供。
- 平台消息为居中灰底的自绘气泡，不 import 客服域组件；不支持表情、语音、撤回与已读回执。
- 申请平台介入与关闭协商都先弹 `cu-modal`；关闭判定只看 `dispute.status == 'closed'`，不看 `closedAt`。
- 关闭后两个按钮与输入区都不渲染，只留「协商已关闭」；不支持关闭后继续留言。
- 不请求接口、不持久化、不弹轻提示。

---

# 售后入口 限制

- 不支持按商品件级过滤动作：只看整单 `status`、`afterSaleId` 与 `afterSaleDeadline`。
- 不处理售后状态细分：已申请售后时只给「撤销」，撤销是否可点由宿主判定。
- 仅按 `afterSaleDeadline` 的日期部分判过期，不重算自然日、不读 `updatedAt`。
- 不处理动作点击后的流程：只发 `click { action, order }`，跳转、弹层、提交都由宿主做。
- 不支持网络与本地持久化：不请求接口、不持久化、不弹 toast；「更多」原地展开，不弹层。

---

# 售后记录卡 限制

- 不支持多商品展开：商品行最多 1 条，其余只折算成「共 N 件」。
- 不处理撤销与填物流的二次确认：只发 `click-action`，确认与提交由宿主做。
- 仅按 `status` 推导动作，不读售后期限、不判断 `reasonCode`。
- 仅展示 `createdAt` 的日期部分，不做相对时间与本地时区换算。
- 不支持网络与本地持久化：不请求接口、不持久化、不弹 toast。

---

# 售后类型选择 限制

- 不支持复选与自定义适用规则：`types` 覆盖时只读 `isEnabled` / `disabledReason`，不推导新规则。
- 不处理类型互斥与推荐排序：内置顺序固定为仅退款、退货退款、换货、补发。
- 仅展示不编造原因：宿主未传 `disabledReason` 时用内置文案，不拼接订单字段。
- 不处理确认后的提交：`confirm` 只带 `{ type }`，申请表单与接口由宿主接。
- 不支持网络与本地持久化：不请求接口、不持久化、不弹 toast；选中不写回 `value`，只在每次打开时同步。

---

# 协议勾选 限制

- 不请求接口：协议数组与勾选态全部由 props 传入，组件不发起任何请求。
- 不持久化：不写 storage、不记忆勾选，页面重建即恢复 `checked` 初始值。
- 不跳转协议地址：`clickLink` 只发协议对象，打开协议页由使用方实现。
- 不内置提交动作：不渲染提交按钮、不校验表单，只负责勾选与协议点击两种交互。
- 不弹 toast：错误展示完全依赖 `error` prop，组件不主动提示。

---

# 金额明细 限制

- 不请求接口：金额行与合计全部由 props 传入，组件不发起任何请求，也不拉取运费或优惠试算。
- 不持久化：不写 storage、不缓存明细，页面重建即恢复 props 初始态。
- 不重算展示金额：行值原样格式化、合计原样展示，核对不通过时只提示不纠正。
- 不处理非整数分：`amountFen` / `totalFen` 按整数分消费，传小数不纠正、不四舍五入。
- 不支持自定义行模板：行结构固定为标签加金额，补充内容走 `extra` / `footer` 插槽。

---

# 购物车栏按钮 限制

- 只作 `cart-bar` 默认插槽的子件使用，不单独承担跳转逻辑：点击只发 `click`，跳转与业务动作由宿主完成。
- `type` 只认 `default` / `primary` / `info` / `success` / `warning` / `error`，未知值按 `default` 灰底处理。
- `size` 只认 `small`（64rpx）/ `normal`（80rpx）/ `large`（96rpx）。
- 形状固定为胶囊圆角，不提供直角档；非 `default` 底色配白字，禁用态统一灰底灰字。
- `disabled=true` 时点击被拦，不发 `click`。
- 不引图标字体、不请求接口、不持久化、不弹 toast。

---

# 购物车栏图标 限制

- 只作 `cart-bar` 默认插槽的子件使用：点击只发 `click`，跳转与业务动作由宿主完成。
- `icon` 是单字符字形或图片地址，不引图标字体；`http://` / `https://` / `/` / `data:` 开头按图片渲染，其余按文字字形渲染。
- `badge <= 0` 不显示角标；超过 `badgeMax`（默认 99，`<= 0` 回退 99）显示「上限+」。
- `icon` 为空时图标位留空，角标仍可显示；`text` 为空时不显示文字行。
- 图片图标由宿主提供地址，组件不发起额外请求；不持久化、不弹 toast。

---

# 购物车栏 限制

- 纯容器：不画按钮、不判断子件数量，子件（`cart-bar-icon` / `cart-bar-button` 或自定义内容）必须经默认插槽显式组合，不靠 `hasCapsuleButtons` 一类隐式开关。
- 栏体 `position: fixed`，不占文档流；`placeholder=true` 时组件补 110rpx 等高占位块，宿主也可自行放占位块。
- 安全区开启时栏体与占位块都补 `env(safe-area-inset-bottom)`。
- 同一页面只挂一个吸底件（`docs/01-交付与接入/限制说明.md` 多实例约束）；需要更多按钮就放进默认插槽。
- 不请求接口、不持久化、不弹 toast。

---

# 购物车商品行 限制

- 不请求接口、不持久化、不弹 toast：勾选、数量、删除都只发事件，落库与提示由宿主完成。
- 勾选与数量都是受控值：组件回显 `checked` / `item.quantity`，宿主未回写时显示态不变；组件不改 `item` 原对象。
- 数量上限 `maxCount=0` 时取 `item.stock`；实际值夹在 `[minCount, maxQuantity]`，超上限步进再发一次 `update:quantity` 带上限值。
- 失效行（`item.isInvalid=true`）整行置灰并显示「已失效」，勾选与步进禁用，左滑不可用；`showSwipe=false` 时全行不可滑。
- 左滑删除用 `cu-swipe-action` + `cu-swipe-action-item` 组合（`cu-swipe-action` 只提供容器，滑动手势在 item 上）；删除按钮点击后 `cu-modal` 二次确认，确认才发 `delete`。
- `cu-number-box` 的 `change` 载荷是字符串，组件 `parseInt` 后再夹取；非数字输入忽略。
- 不调剪贴板、不引图标字体（图片加载失败时显示标题首字占位）。

---

# 商品分类 限制

- 不请求接口：分类数据全部由 `category` prop 驱动，不发起任何请求。
- 不持久化：不写 storage、不缓存选中项，页面重建即回到默认第一项。
- 不支持整页滚动时左栏吸顶：固定左栏 + 右栏独立 `scroll-view`。
- 仅左栏同时下发 `scroll-into-view` 与 `scroll-top`；App 端 `scroll-into-view` 不产生滚动，由 `scroll-top` 兜底。
- 不自动选中三级分类：三级格点击只 emit `panelThirdClick`，跳转由宿主接线。

---

# 消息气泡 限制

- 图片高度按宽度 1.25 倍固定，不读图片原始宽高，也不做等比留白。
- 只识别 `text` / `image` / `goods` / `order` / `system` 五种消息体，未知 type 按文本兜底。
- 商品与订单卡是只读紧凑行，点按只发气泡级 `click`，不下钻到商品 / 订单详情。
- 长按坐标取最近一次 touchstart 的触点，与长按触发点的实际位置可能有偏差。
- 不预览大图、不调剪贴板、不请求接口、不持久化、不弹 toast。

---

# 输入条 限制

- 表情面板是内置的 8 个固定表情，不接系统表情键盘，也不做最近使用。
- 图片入口只发 `select-image`，不调 `uni.chooseImage`、不上传、不预览。
- 不做键盘高度监听与避让，只保留底部安全区；键盘占位由宿主（会话窗的 `keyboardHeight`）负责。
- 字数到上限只显示提示，不阻止宿主回写超长值。
- 不请求接口、不持久化、不弹 toast。

---

# 会话窗 限制

- 消息体只识别 `text` / `image` / `goods` / `order` / `system` 五种，未知 type 按文本兜底。
- 时间条按 `createdAt` 的 ISO 串前 16 位取时分，不做时区换算；跨天一律插时间条，跨零点的 5 分钟内也会插。
- 滚动位置回填依赖 `scroll` 事件回报的新 `scrollHeight`；内容不足一屏时不会产生滚动，也不存在位置跳动。
- 输入条是精简版（输入 + 发送），图片、表情、字数上限等能力由 `chat-input` 承担，本件不内嵌。
- 不监听键盘、不调平台键盘 API、不请求接口、不持久化、不弹 toast；消息状态只读，不自动重发。

---

# 评论 限制

- 不请求接口、不持久化：数据全部由 `info` / `images` / `videos` / `follow` prop 驱动。
- 不播放视频：字典 `ShopComment.videos` 为 URL 数组且无封面字段，视频位渲染深色块 + 「▶ 视频」占位，点击只 emit `clickVideo`，宿主自行接播放器。
- 图片最多取 9 张；`imagesRows='multi'` 为三列九宫格，`'one'` 为单行横滑。
- `lines` 截断按 40rpx 行高换算最大高度，不渲染省略号；`lines <= 0` 不截断。
- 星级用字符 ★ / ☆，`score` 四舍五入取整，不引图标字体。
- 点赞态与点赞数由 `info` 提供，组件不自行翻转、不累加。
- `operation` 中未知类型按钮原样显示类型名，不隐藏、不报错。

---

# 全局配置 限制

- 不请求接口：本件只接收 props 并写内存 store，不发起任何网络请求。
- 不持久化：货币符号 / 日期格式 / 默认图只存在内存，不写 storage、不新增 storage key；语言切换沿用 colorui-x `cuSetLocale` 既有行为。
- 不校验语言码：`locale` 原样交给 `cuSetLocale`，无法识别的码不切语言、不报错。
- 不消费业务实体：不接任何 `Shop*` 实体，不渲染业务内容，只提供一个默认插槽。

---

# 会话列表 限制

- 免打扰字段（`isMuted`）不在数据字典内，属宿主可选扩展；不传时按普通未读徽标显示。
- 置顶字段按字典 `isPinned` 读取；方案 §6.6 写的 `pinned` 不作数（台账 209）。
- 左滑只有置顶 / 删除两项，不含免打扰、标记已读等操作。
- 删除只发事件，不在组件内移除数据；置顶同样只发事件。
- 不请求接口、不持久化、不弹 toast；空态重新加载只发 `retry`。

---

# 优惠券选择 限制

- 面板显隐受控：关闭只发 `update:show(false)`，组件不自行改 `show`。
- 选中只改组件内高亮并发 `select`；`confirm` 才是宿主的最终确认信号，组件不自行关闭面板。
- 「不使用优惠券」的载荷固定为 `{ coupon: {} }`，宿主按空对象判定。
- 不可用券置灰且点按不发事件；不可用原因取 `reason` 原样展示。
- `bestId` 与券上的 `isBest` 任一命中即标「推荐」，组件不比较优惠力度。
- 加载态拦截列表点选与「不使用」；`onlyUsable` 开关不受加载态限制。
- 替换 `header` / `empty` / `footer` 插槽后，关闭、重试与确认逻辑由宿主负责。
- 金额、门槛与到期日只展示：`discountFen` 走 `formatFen`，`expiresAt` 取 ISO 串前 10 位。
- 不请求接口、不持久化、不弹 toast。

---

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

---

# 优惠券 限制

- 不请求接口：券面信息全部由 `couponData` 与 props 传入，组件不发起任何请求。
- 不持久化：不写 storage、不缓存领取状态，`isReceived` 由使用方回传。
- 不处理领取结果：按钮只 emit `btnClick`，领券接口、状态回写与 toast 都由使用方实现。
- 不支持图标字体与图片资源：已使用态只用词条文本表达。
- 仅展示券面六个字段（标题、说明、标签、有效期、面额、领取态），其余实体字段忽略。

---

# 预约时段 限制

- 弹层显隐受控：`show` 由宿主传入；点 × / 点遮罩 / 确定只发 `update:show(false)`，组件不自动隐藏。
- `value` 变化会覆盖内部选中；点日期会清空已选时段并发 `change { dateId, slotId: '' }`。
- `maxDays` 只做展示裁剪；`dates` 原数组不变，超出天数的数据不进入渲染。
- 已过期时段由宿主过滤，组件只按 `disabled` 渲染，不做时间比较。
- 已约满原因缺省时回落「已约满」；时段两列网格为固定 48% 宽，不随屏宽换列。
- 确定后发 `confirm` 与 `update:show(false)`，幂等键与订单写入由宿主负责。
- 不请求接口、不持久化、不弹 toast。

---

# 配送日期 限制

- `activeKey` 为 ISO 日期串，默认空串；参考实现的数值键 `9999` 不适用。
- 只渲染 `data` 给定的日期，不做日期推算、不过滤过期。
- `isDisabled=true` 只置灰，不发 `select`；选中态只由 `activeKey` 决定，组件不改写 `activeKey`。
- 短日期取 ISO 串第 6–10 位；非 ISO 串原样显示。
- 横向滚动条隐藏；`scroll-view` 只支持横向滑动，不支持拖动。
- 不请求接口、不持久化、不弹 toast。

---

# 精确配送时段 限制

- 精确区间取 ISO 串第 12–16 位的时分，不换算时区、不解析成时间戳；非标准串不显示第三段。
- `activeKey` 为时段 id，默认空串；组件不改写 `activeKey`。
- 只按 `isDisabled` / `isAvailable` 渲染，不过滤过期时段。
- 三段嵌套为纯展示嵌套，不是三组级联选择；点任意时段行即选中该 slot。
- mock 数据的 `text` 与 `startAt` / `endAt` 时分一致时会出现两行同值，属数据形状而非重复渲染。
- 不请求接口、不持久化、不弹 toast。

---

# 配送时段 限制

- `activeKey` 为时段 id，默认空串；组件不改写 `activeKey`，选中态只能由宿主回传。
- 日期分组按 `data` 顺序全量渲染，不过滤禁用日期与过期时段。
- 父日期 `isDisabled=true` 时其下全部时段置灰；`isAvailable=false` 的时段不带原因时回落「已约满」。
- 跨天时段按一个 slot 渲染，不做跨天拆分或二次分组。
- 加价只显示 `feeFen`，不含运费计算。
- 不请求接口、不持久化、不弹 toast。

---

# 配送范围查询 限制

- 组件只读 props：可达性、运费与时效均由宿主查询后传入，组件不发起查询。
- 四态优先级：`loading` → 地址为空（未查询）→ `deliverable=true`（可达）→ 不可达。
- 不可达态只渲染原因与「修改地址 / 重新查询」，不渲染运费与时效。
- `feeFen <= 0` 一律显示「免运费」，不区分金额为零与未定价。
- `estimateAt` 为空时不显示时效行；格式化失败回落原串。
- 不画地图、不算距离。
- `url` / `linkType` 为契约透传字段，本件未接线。
- 不请求接口、不持久化、不弹 toast。

---

# 配送提示条 限制

- 只展示与发事件：点按只发 `click`，配送方式选择面板与运费重算由宿主接。
- `estimateAt` 经 `utils/shop-date.uts` 的 `formatMonthDay` 取 ISO 串月日：中文 locale 显示「M月D日」，英文 locale 显示 `YYYY-MM-DD`；不解析时区、不做日期加减、不算「还剩几天」。
- `feeFen<=0` 一律显示「免运费」，不区分 0 与负数。
- `type` 只认 `express` / `pickup` / `local-delivery` 三档，未知值按快递处理。
- `clickable=false` 时不显示箭头且点按被拦，不发 `click`。
- `detail` 非空时原样展示，不再拼运费与预计送达。
- 不请求接口、不持久化、不弹 toast。

---

# 配送方式及时间 限制

- 弹层显隐受控：`show` 由宿主传入，组件只发 `closeMask` / `close` / `confirm`，不自行关闭、不发 `update:show`。
- 模式由 `deliveryDateData` 形状推断，没有 `mode` prop；三档互斥，混合形状按「精确时段」处理。
- 确定按钮在日期模式要求已选日期、其余模式要求已选时段；未选满时禁用且不发 `confirm`。
- 三种模式内部自绘，不 import `delivery-date` / `delivery-datetime` / `delivery-datetime-accurate`；与子件的 UI 细节不保证逐像素一致。
- 参考实现的弹层样式与动画时长三项未保留：本仓 `cu-popup` 无动画层，圆角改由 `round` 透传。
- 参考实现的 `onSure` 收为 `confirm`；载荷 `item` 在日期模式为日期对象、其余模式为时段对象。
- 只能选到已展示的日期与时段；不请求接口、不持久化、不弹 toast。

---

# 商详底栏 限制

- 不请求接口、不持久化：计数、收藏态与可用性全部由 props 驱动。
- `position: fixed` 贴底（层级 `$shop-z-bar`），组件不占文档流；宿主需在页面底部放等高占位块，否则会遮挡页面末尾内容。
- 角标只在 `cartCount > 0` 显示，`>99` 显示 `99+`。
- 文案超过 6 字在脚本里截断为前 6 字加「…」，不做像素级省略号测量。
- `disabled` 只拦主 / 次按钮；客服 / 店铺 / 收藏 / 购物车入口不受影响。
- `favorited` 受控，组件不自行翻转；不引图标字体、不弹 toast、不做任何跳转。

---

# 电子卡 限制

- 不请求接口：面值与数量全部在组件内联动，不发起任何请求。
- 不持久化：不写 storage、不缓存选中面值与数量，页面重建即回到第一项与初始数量。
- 不校验库存、限购与支付方式，不加购物车、不弹 toast。
- 不处理小数面值：自定义输入只接受整数分，超界夹到 `cardAmountMin` / `cardAmountMax`。
- 仅使用 `cu-number-box` 做数量步进，不自绘加减按钮。

---

# 收藏夹 限制

- 两栏共用一套卡片，但只按条目自带的 `type` 过滤：`type` 为空串的条目两栏都显示（宿主已按栏取数时不受影响），本件不猜缺字段条目属于哪一栏。
- 空态文案按 `type` 两档：`goods` → 「暂无收藏商品」，`shop` → 「暂无收藏店铺」；`type` 传第三值按 `goods` 处理。
- `change-type` 只在点非当前栏时发，点当前栏不发；`type` 是受控值，宿主回写才切栏。
- 价格行只在条目 `type != 'shop'` 且 `priceFen > 0` 时出现：店铺收藏的 `priceFen` 恒为 0，不渲染「¥0.00」。
- 失效条目置灰走显式修饰类（`__card--muted` / `__title--muted`，uvue 只支持单类选择器），勾选、取消收藏与 `click` 照常可用，不锁交互。
- 失效标与原因行了来自 `isInvalid` / `invalidReason`：`invalidReason` 为空只出标不出行，超长不截断。
- 单条与批量取消复用同一个 `cu-modal` 二次确认（批量一次确认），确认后先关弹窗再 emit；无 `id` 的条目点「取消收藏」不发 `cancel`。
- `update:selectedIds` 载荷是新的 id 数组本身；「全选」只并入当前栏 id、「取消全选」只摘掉当前栏 id，跨栏选中不受影响。
- `batch-cancel` 的 `ids` 与底部「已选 N 条」同源，都取「当前栏 ∩ `selectedIds`」，不把其他栏的选中一并删掉。
- 不读 `ShopFavorite` 外层的 `total` / `isEditing` / `invalidCount`：条数本件自己按当前栏统计，管理态只看 `editing`。
- 加载更多按钮只看 `hasMore`（非加载中才出），不自动分页、不请求接口；`cancel` / `batch-cancel` 也不改数据，由宿主删完再换 `items` 传入。
- 金额一律走 `formatFen` + `shopCurrencySymbol`；不持久化、不弹 toast。
- `loading` 只替换分栏行以下的列表区，分栏行、`footer` 插槽与加载中之外的 `hasMore` 按钮位仍按条件渲染。

---

# 商品卡片 限制

- 不请求接口：卡片内容全部由 `goods` 实体与 props 驱动，不发起任何请求。
- 不持久化：不写 storage、不缓存商品数据，页面重建即回到 props 初始态。
- 不处理交易动作：加购、收藏、结算均不实现，卡片与店铺行点击只抛 `click` / `clickShop`。
- 不引入图标字体：店铺 logo 为空串时只显示店名首字圆形块。
- 仅六个具名作用域插槽可替换对应区域，不提供图片懒加载、失败重试等图片组件能力。

---

# 商品筛选 限制

- 不请求接口：筛选数据全部由 `priceRanges` / `filterAttrs` / `goodsAttrs` 三个数组 prop 驱动，不发起任何请求。
- 不持久化：不写 storage、不缓存展开状态与选中项，重建即回到 props 初始态。
- 不本地改选中：点击只 emit，选中态真源是各组的 `selected` 数组，需宿主更新 props。
- 仅对 `options` 超过 `maxLine × 3` 的组显示展开 / 收起，展开状态只保存在组件内。
- 不提供局部容器模式：面板与遮罩为整屏 `fixed` 层，放在任意页面节点下都会覆盖全屏。
- 不处理价格自定义输入与地址选择弹窗，只 emit `selectedPrice` / `clickAddress` 由宿主接线。

---

# 商品主图 限制

- 不内嵌视频播放器：视频项只显示封面与播放按钮，点击 emit `play`，播放由宿主唤起。
- 不引 `cu-icon`：播放按钮用字符「▶」，不提供图标类名入口。
- 不请求接口、不持久化：媒体数据全部由 `media` prop 驱动，预览由宿主调 `uni.previewImage`。
- 未使用 `cu-swiper`：`cu-swiper` 只有指示器插槽，装不下 overlay 角标与视频播放按钮，改用平台原生 `swiper`。
- `height` 只收 px 数值并按 ×2 落 rpx；不支持百分比高度。
- 单张媒体时强制关闭自动轮播，并隐藏圆点与序号。

---

# 商品参数 限制

- 不请求接口、不持久化：参数分组全部由 `groups` prop 驱动。
- 折叠按全局行数计算（跨分组累计），超过 `maxVisible` 才出现「展开全部 / 收起」；`maxVisible <= 0` 或 `expandable=false` 时不折叠，保证数据不会永久不可见。
- `copy` 只对 `isCopyable=true` 的行长按生效；组件不调剪贴板、不弹 toast，复制由宿主完成。
- 空分组不渲染；全部为空时显示「暂无参数」。
- 两列用 flex 行实现，不用 `<table>`（跨端不稳）；行间分隔用 1rpx divider view，不用单边 `border`（Android 端会补成四边）。
- 长 value 自动换行，不做行数限制与省略号截断。

---

# 浏览足迹 限制

- 分组由宿主传入，本件不自算日期：`groups[].date` / `label` 原样用，`label` 为空退回 `date`；条目数为 0 的组不渲染组头，也不占位。
- 组内按 `visitedAt` 倒序（选择排序），组间顺序保持传入顺序；`visitedAt` 只按段拆 `YYYY-MM-DDTHH:mm:ss` 换毫秒，解析不出记 0、排到最后。
- 不渲染「已失效」：方案 §6.9 要求失效商品同样展示并标注，但 `ShopHistoryItem` 只有 `id` / `goodsId` / `title` / `imageUrl` / `priceFen` / `visitedAt` 六个字段，字典与 `history.schema` 均无失效位 ⇒ 不加 prop、不造字段。失效角的显示文案由宿主在外部拼接（如自渲染角标或标题前缀），本件不提供失效位（2026-11-10 台账 228 裁定：不动契约，文档写明宿主拼 title）。
- `editing` 与 `selectedIds` 都是受控值：点勾选只发 `update:selectedIds`（载荷是新的 id 数组本身），宿主回写才变态；本件不代宿主记账。
- 无 `id` 的条目不参与选中：勾选直接返回不发事件，「全选」也不把它计入，底部「已选 N 条」只统计宿主回写的选中数。
- 「清空全部」常驻工具条（非管理态也可点）；「删除选中」只在管理态且已选数大于 0 时可点，未选中时点了不发事件。
- 「清空全部」与「删除选中」复用同一个 `cu-modal` 二次确认，确认后先关弹窗再 emit，两问不同时出现。
- `clear` 与 `delete` 都不改本件数据：删除只给 `ids`，清数据由宿主完成后换 `groups` 传入。
- 时间行取 `visitedAt` 的 11–16 位（HH:mm），长度不足 16 不渲染该行；日期本身由组头给出，条目不重复显示日期。
- 金额一律走 `formatFen` + `shopCurrencySymbol`；不请求接口、不持久化、不弹 toast。
- `loading` 替换工具条以下的整块区域（含列表与底部操作行），卡面根节点与 `footer` 插槽仍渲染。

---

# 安装预约 限制

- 只读 8 个 props，不请求接口、不持久化；日期与时段由宿主按 `ShopAppointmentDate` 结构传入。
- 不 import 兄弟 `cu-shop-*`；日期 / 时段读取逻辑（约 20 行）在各件内自持。
- 组件不做日期过滤、不判过期，`isDisabled` / `isAvailable` / `disabledReason` 原样渲染。
- 未选满（`dateId` 或 `slotId` 为空）时提交禁用；`submitting=true` 时也禁用并转 loading。
- 切换日期会清空已选时段；点击禁用日期 / 时段不发 `change`。
- `appointmentId` 非空时按钮文案为「确认改约」，取消先在弹层内出内联二次确认（不使用 `cu-modal`）。
- 提交只发 `submit { data, valid, errors }`；幂等键由宿主携带，组件不生成。
- `contact` / `remark` 用原生 `input` 编辑，失焦时发 `change`；组件不回写 props。
- 无 `loading` / `error` prop；不弹 toast。

---

# 发票详情 限制

- 不写剪贴板、不调下载 API：`copy` / `download` 只 emit 原文与 URL，由宿主执行。
- 不解析嵌套金额结构：直接读平铺的 `invoice.amountFen`（分）。
- 不支持多张发票或列表：一件只承载一张 `ShopInvoice`。
- 状态只认 `pending` / `issued` / `rejected`，其它值显示 `-`，不做状态映射扩展。
- `issuedAt` 只做 ISO 字符串截取，不转时区、不做相对时间换算。
- 空态只按 `id` / `title` / `invoiceNo` 三项判定，不做字段级骨架屏。
- 不请求接口、不持久化、不弹 toast；`loading` 只替换主体，不锁 header / footer 插槽。

---

# 开票信息选择 限制

- 不内置抬头 / 收票人编辑表单：行尾「编辑」只 emit `click-title` / `click-receive { item, index }`，编辑弹层由宿主提供。
- 不自动选中默认抬头或默认收票人：`isDefault` 只用于显示默认标。
- 邮箱只校验 trim 后非空，不校验格式、不做域名白名单。
- 错误只在提交后汇总展示，不定位到具体输入框，也不阻断输入。
- `contents` 只归一 `detail` / `category` 两个枚举与「商品明细」/「商品类别」两个标签，其余字符串按原值输出。
- 字段口径固定为 `ShopInvoiceSelection.receiveInvoiceId`，不兼容方案 §6.7 的 `receiveId` 写法。
- 不请求接口、不持久化、不弹 toast；`loading` 只替换主体，不锁 header / footer 插槽。

---

# 发票抬头编辑 限制

- 表单数据受控回填：`data` 变化会重建表单并清空报错，组件不自行拉取抬头详情。
- 校验不拦截提交：`valid=false` 也发 `submit`，是否终止由宿主决定。
- 专票的纳税人识别号输入框只读，不参与校验；切换抬头类型会清空税号报错。
- 提交按钮文案仅认 `submitButtonText` 与词条，不读 `data` 里的按钮字段。
- `titleType` prop 非空时优先于 `data.titleType`。
- `url` / `linkType` 为契约透传字段，本件未接线。
- 不请求接口、不持久化、不弹 toast。

---

# 发票抬头列表 限制

- 单条卡片：`data` 只承载一张抬头，列表由宿主 `v-for` 拼装。
- 状态标仅专票显示，普票即使带 `status` 也不渲染。
- 资料为空显示 `-`，不区分空字符串与缺失。
- `isEdit` / `isDelete` 为真且 `data` 未显式置假时才显示按钮；两者都假时操作行与 `extra` 插槽一起隐藏。
- 勾选、默认标与状态只做展示，组件不改状态、不发状态变更事件。
- `url` / `linkType` 为契约透传字段，本件未接线。
- 不请求接口、不持久化、不弹 toast。

---

# 留言板 限制

- 契约没有营业时间参数，非服务时间提示常显，不区分在线 / 离线时段。
- 内容按 trim 后至少 5 字，不提供富文本、图片或附件上传。
- 手机号可空；填了必须为 11 位合法号码，校验复用 `utils/address.uts` 的 `isValidPhone`。
- `success` 完全受控：组件不请求接口、不判定提交结果；有效提交后是否进入成功态由宿主决定。
- 成功态只有关闭按钮，不提供「再留言一条」或查看留言详情。
- `submitting` 只禁用按钮并禁止遮罩关闭，不做倒计时或重试。
- 不请求接口、不持久化、不弹 toast、不 import 兄弟 `cu-shop-*`。

---

# 登录 限制

- 不请求接口：登录与获取验证码都只发事件载荷，组件不发起任何请求。
- 不持久化：不写 token、不存账号密码、不写 storage，页面重建即清空输入。
- 不发短信：验证码倒计时由 `isGetCode` 驱动展示，真实发码由使用方完成。
- 不弹 toast：`toastErrorText` 与 `getCodeErrorToast` 都以页面内文案展示。
- 不提供按钮透传：参考实现的 `buttonProps` 不支持，按钮样式由本件固定。
- 不处理自定义输入框判定：参考实现在 `input` 插槽存在时交由使用方控制按钮可用性，本仓禁 `$slots`，统一按内置字段完整度判定。

---

# 物流卡片 限制

- 只读 `logistics` 一个对象，不请求接口、不合并多单物流；多单由宿主拆成多张卡片。
- 最新节点固定单行省略；完整轨迹由 `logistics-timeline` 承担，本件不展开节点列表。
- 承运商只显示文字标签，不引图标；无 `carrierName` 时不显示标签位。
- 单号点击只发 `copy { text }`；`copyable=false` 或单号为空的点击不发事件。
- 电话按钮只在 `phone` 非空且非加载态时出现；只发 `call`，不调平台拨号。
- `loading=true` 时卡片主体与操作区不渲染，只显示加载图标。
- 不持久化、不弹 toast。

---

# 物流轨迹 限制

- 入参 `nodes` 原数组不变；组件内先 `sortLogisticsNodes` 再渲染，宿主无需预排序。
- `currentIndex` 是排序后的下标；越界或负数回落 0，只允许一个节点高亮。
- 节点文本折叠按 40 字阈值判定（`max-height: 80rpx` 截断），不做按行数精确测量；展开后不再截断。
- 空态、错误态、加载态三者互斥，优先级：加载中 > 错误 > 空态 > 列表。
- 错误态只显示宿主传入的 `error` 文案，组件不生成错误文案。
- 竖线只在有节点时绘制；首节点上方与末节点下方不画线。
- 复制只发 `copy`，不调剪贴板；电话只发 `call`，不调拨号。
- 不请求接口、不持久化、不弹 toast。

---

# 会员卡 限制

- 不做升级 / 续费动作：`click-upgrade` / `click-renew` / `click-benefit` 只 emit，不跳页、不调接口、不写存储。
- 不扩展等级档位：颜色修饰类只覆盖字典 `member.level` 五档（`normal` / `silver` / `gold` / `platinum` / `diamond`），其余 code 一律走 `--unknown` 中性色，不猜档名。
- 不自判满级：满级只按 `utils/account.uts` 的 `nextLevel(level) == level` 判，不看 `nextGrowth` 是否为 0。
- 权益不做查看更多：只渲染前 6 条，第 7 条起折叠；段尾「查看全部」是静态文字，卡面未定义对应事件，故不 emit。
- 权益元素只认 string：非字符串元素直接跳过，不做对象到文案的字段映射。
- 到期只做日期段展示：`expireAt` 只取 ISO 前 10 位，不转时区、不做剩余天数换算；续费阈值固定 30 天，不可配。
- 不写 CSS 背景：背景只能由 `background` 插槽提供（静态门 S2 禁 `background-image`），权益与等级标识都不引图标。
- 不请求接口、不持久化、不弹 toast；`loading` 替换整个主体，只保留 `background` 插槽。

---

# 消息中心 限制

- 分组字段以数据字典 `ShopMessageGroup` 为准（`title` / `latestText` / `items`），方案 §6.6 的 `name` / `latest` 不采用（台账 209）。
- 固定四组，不支持自定义分组，也不支持调整顺序或只显示有内容的分组。
- 每组只取 `items[0]` 作为最新一条，不展开分组内的完整消息列表。
- 全部已读只发 `read-all`，不在组件内改未读数或分组状态。
- 不请求接口、不持久化、不弹 toast。

---

# 订单取消面板 限制

- 弹层 6 条（`show` / `popupTitle` / `closeOnClickOverlay` / `round` / `height` / `safeAreaInsetBottom`）由参考件的 `popupProps` 扁平化而来；`buttonProps` / `textAreaProps` 不透传，按钮与文本域走本库默认样式。
- `cancelReason` 元素按 `{ reason }` 消费，其余字段原样随 `submitBtn.item` 回传。
- `switchStatus` 表示「其他原因文本是否非空」，不是参考件的开关语义。
- 单选只是视觉，选中逻辑由面板自管；`canCancelReason=true` 时再次点击已选行可反选。
- 每次打开面板清空已选原因与文本。
- 关闭只发 `close`，不改 `show`；提交只发 `submitBtn`，不自动关闭。
- 不请求接口、不持久化、不弹 toast。

---

# 订单卡片 限制

- 动作缺省由 `resolveActions(order)` 按状态推导；`actions` 非空时只保留指定 key，主次仍取内置矩阵。
- 金额一致性由 `orderAmountCheck(order)` 判定，不相等时显示「明细」入口与差额；组件不修正金额。
- 折叠与「明细」只改组件内部状态，不发事件。
- 常显动作最多 3 个，超出收进「更多」弹层；弹层里点动作发同样的 `clickAction`。
- 商品行为自绘只读版，不承载改数量、勾选、删除等购物车能力。
- 骨架态与 `clickable=false` 下整卡点击不发 `click`；商品行与动作按钮仍各自可点。
- 倒计时归零后同一次倒计时只发一次 `countdownFinish`。
- 不请求接口、不持久化、不弹 toast。

---

# 订单详情头部 限制

- 状态图形用几何色块占位，不引入图标字体；需要真实图标时替换 `icon` 插槽。
- `theme` 只认 `success` / `warning` / `danger` / `neutral` 四档，其余值按 `primary` 处理。
- `status` 只认 `pending-payment` / `pending-shipment` / `pending-receipt` / `completed` / `closed` / `after-sale` 六个短码，其余按 `unknown` 取文案；`statusText` 非空时优先。
- 倒计时归零只发一次 `countdownFinish`；`countdownMs` 重新变为正数后才允许再次触发。
- 副标题固定 2 行截断，超长不展开。
- 进度行点击只发 `clickProgress`，组件不做跳转。
- 不请求接口、不持久化、不弹 toast。

---

# 下单商品预览 限制

- 商品行为自绘只读版：不 import `cu-shop-order-card` / `cu-shop-cart-item`，不承载改数量、勾选、删除等购物车能力。
- 折叠只截断展示行数，不改 `items`；展开态由组件内部维护，切换只发 `expand`（无载荷）。
- 件数与金额只展示：`totalCount` / `totalFen` 由宿主汇总后传入，组件不按行加减、不读购物车数据。
- `showMore` 只发 `clickMore`，跳转目标由宿主决定。
- 商品图缺失时渲染占位块，不发起图片兜底请求。
- 不请求接口、不持久化、不弹 toast。

---

# 订单进度 限制

- 节点状态优先读节点上的可选 `status`（`done` / `current` / `pending` / `exception`）；缺省时按 `current` 与下标推导。
- `current` 越界时回退到首个 `isActive` 节点，仍无则按第 0 个。
- 节点超过 5 个时强制纵向排布，`vertical` 只用于显式指定。
- 异常节点用颜色与「异常」角标同时表达，不只靠颜色。
- 时间取 `createdAt`，经 `formatMonthDay` 只显示月日。
- 节点数组为空时显示空态文案，不发事件。
- 点击节点只发 `clickNode({ node, index })`，组件不做跳转。
- 不请求接口、不持久化、不弹 toast。

---

# 订单备注 限制

- 面板显隐受控：`show` 由宿主传入，组件只发 `close`，不自行关闭。
- 参考件的 `visible` 在本库统一改名为 `show`。
- 初始文本取 `remark` 属性；后续 `remark` 变化会覆盖内部文本。
- 点标签时按「空则置值，否则空格拼接」追加，同时发 `clickTag` 与 `change`。
- `change` / `submit` / `close` / `clickOverlay` 的载荷都是当前备注字符串，`open` 无载荷。
- 文本域字数统计常开，上限由 `maxLength` 控制。
- 不请求接口、不持久化、不弹 toast。

---

# 支付方式选择 限制

- 组件不调用支付 SDK、不生成订单、不弹 toast；`submit` 只把选中方式交给宿主。
- `value` / `agreed` 受控：组件只发 `update:value` / `update:agreed`，不自行选择或勾选。
- 余额不足判定：仅 `balanceFen>0` 且 `amountFen>balanceFen` 时置灰，提示「余额不足，还差 ¥x」；提示优先于 `disabledReason`。
- `isDisabled=true` 的行置灰并不可选，`disabledReason` 作为提示文案。
- 提交禁用条件：`submitting=true`、未选支付方式、或 `showAgreement=true && agreed=false`。
- 替换 `footer` 插槽后，提交按钮的禁用与加载逻辑由宿主负责；协议链接始终由组件发 `clickAgreement`。
- 金额只展示：标题金额走 `formatFen(amountFen)`，不重算手续费或优惠。
- 空列表渲染「暂无可用支付方式」文案。
- 不请求接口、不持久化、不弹 toast。

---

# 自提点 限制

- 只读 `points` 数组，不请求接口、不做距离排序；排序与筛选由宿主完成。
- 距离字段只认字典的 `distance`（米），不读方案 §6.8 的 `distanceMeters`；营业时间只认 `workTime`，不读 `businessHours`（台账 192）。
- 导航只发 `navigate { latitude, longitude, name }`，不调平台导航；字典无坐标时载荷回落 `0`，宿主需自行补齐。
- 选中态只认 `selectedId`，数据里的 `isSelected` 不生效。
- 拨号按钮只在 `showPhone=true` 且 `phone` 非空时出现；只发 `call`，不调平台拨号。
- `loading=true` 时列表、空态与重试都不渲染，只显示加载图标。
- 不持久化、不弹 toast。

---

# 积分中心 限制

- 不存档位：`activeType` 是受控值，点档只发 `change-type { type }`，宿主回写才切栏；组件内部不保存选中态。
- 不分页取数：`records` 一次性传入，`hasMore` / `load-more` / `retry` 只做展示与 emit，不缓存、不去重、不追加。
- 不做过滤之外的聚合：余额、过期数量与明细金额一律由宿主算好传入，组件只格式化不汇总。
- 符号只由 `type` 决定：`points` 取 `Math.abs` 后按 `earn` 补「+」、其余补「−」；传入负值不会显示两个减号，但也不会反向变正。
- 档位只认 `''` / `earn` / `spend` / `expire` 四档：明细出现其它 `type` 只在「全部」栏显示，不新增档位。
- 时间比较只到日：`createdAt` 按 `YYYY-MM-DD` 段换算毫秒，同日记录视为相等、保持传入次序，不做时分秒排序。
- 空态按可见记录判：过滤后为 0 即走空态，不区分「无记录」与「该档无记录」两种文案。
- 不请求接口、不持久化、不弹 toast；`loading` 只替换明细区，标题 / 余额 / 提示条 / 档位行仍渲染。

---

# 积分抵扣行 限制

- 汇率宿主换算：组件只展示 `deductFen`，不做积分到金额的计算，也不读汇率配置。
- `enabled` / `points` 受控：组件只发 `update:enabled` / `update:points`，不自行翻转开关。
- 输入超上限（`maxPoints`，为 0 时取 `availablePoints`）时夹到上限、回写 `update:points`（上限值）并显示超限提示。
- `availablePoints=0` 时整行禁用：开关不可点、输入区不渲染、副标题显示「暂无可用积分」。
- 开关关闭保留上次积分值，组件不清零。
- 输入只取数字字符，空输入按 0 处理；不处理小数积分。
- 替换 `extra` 插槽不改变上述约束。
- 不请求接口、不持久化、不弹 toast。

---

# 价格区 限制

- 不请求接口：金额与分期信息全部由 props 传入，组件不发起任何请求。
- 不持久化：不写 storage、不缓存价格，页面重建即恢复 props 初始态。
- 不做计算：汇率、折扣、会员价与分期金额都由调用方算好传入，本件只格式化展示。
- 不处理非整数分：`priceFen` 等字段按整数分消费，传小数不纠正、不四舍五入（显示交由 `formatFen`）。
- 不支持自定义货币符号：符号统一取共享 store 的 `shopCurrencySymbol`，`showSymbol` 只控制是否显示。

---

# 商品 Feed 流 限制

- 不请求接口：列表数据全部由 `data` prop 驱动，不发起任何请求。
- 不持久化：不写 storage、不缓存滚动位置与分页状态，重建即回到初始态。
- 不接管分页：`loadMore` / `refresh` 只 emit，追加数据与关闭 `loading` 由宿主完成。
- `initProductNum` 只做渲染层裁剪：`>0` 时只渲染 `data` 前 N 条，`<=0` 视为不限；不修改 `data` 本身，也不改变 `hasMore` / `loadMore` 的分页口径。
- 仅双列与单列两种版式，`col` 传其他数值按双列处理。
- 不重试失败图片：封面加载失败后换成 `errorImg`，同一条不再重复请求。

---

# 促销条 限制

- 不请求接口、不持久化：促销数据全部由 `promotions` prop 驱动。
- 展开只改内部状态、不 emit：`expand` 为声明保留；展开后不能再次收起，收起需宿主重建组件。
- 「共 N 条促销」的 N 是促销总数，不是被折叠条数；`expandable=false` 时不显示该行。
- 未知 `type` 不渲染类型标，但该行文案仍会显示。
- 不引 `cu-icon`、不弹 toast、不做促销倒计时。

---

# 问大家 限制

- 不请求接口：问题列表、`hasMore` 与加载态全部由 props 驱动，组件只发事件。
- 组件无 `error` prop，失败重试入口挂在空态里（`retry` 事件）；空态默认渲染 `cu-empty` + 「重试」链接，可用 `empty` 插槽整体替换。
- 一次只展开一条；展开项按列表下标判定，不依赖 `id`，缺 `id` 的数据也能正常展开。
- `answer` 为空串时显示「暂无回答」，且不显示「有用」按钮。
- `useful` 只 emit，不本地累加 `helpfulCount`；`retry` 只 emit，组件不做重试。
- `loading=true` 且列表为空显示骨架；列表非空时只把「查看更多」文案换成加载中并拦点击，不遮挡已有内容。
- 时间只截取 ISO 串前 16 位显示 `YYYY-MM-DD HH:mm`，不做时区换算；箭头用文字 `∨ / ∧`，不引图标字体；不弹 toast。

---

# 快捷入口 限制

- 不请求接口：入口数据一次性由 `data` 传入，不做懒加载与增量请求。
- 不持久化：不记录当前屏或滚动位置，页面重建即回到第一屏。
- 不处理跳转：入口的 `url` 随 `item` 原样抛出，导航动作由使用方实现。
- 仅 `swiper` 档显示指示点，`slide` 档无指示器；两档都不自绘轮播与进度条。
- 不支持分组字段：`data` 元素里的 `groupIndex` 不参与分屏，分屏只按 `columns × rows` 切片。

---

# 常见问题 限制

- 手风琴展开态完全受控：组件只按 `expandedId` 渲染，不会自行切换；`toggle` 后需宿主回写。
- 一次只展开一个分组，不提供多组同时展开模式。
- 答案只用 `<text>` 渲染纯文本，不支持 HTML、富文本或链接跳转。
- 分组内问题超过 8 条时展开体固定高 720rpx 并在内部滚动，不做「查看更多」分页。
- `items` 为空的分组仍显示分组头与「0 个问题」，不自动隐藏。
- 问题与分组只读，不支持在组件内编辑、点赞或反馈「是否有帮助」。
- 不请求接口、不持久化、不弹 toast、不 import 兄弟 `cu-shop-*`。

---

# 收货确认卡 限制

- 只读 6 个 props，不请求接口、不持久化；收货人 / 手机号的脱敏由宿主负责。
- 确认收货必须过内部 `cu-modal` 二次确认；确认后只发 `confirm`，组件不改 `status`，也不收起外部页面。
- `status='signed'` 时按钮为「已完成」并禁用；`showConfirm=false` 时不渲染按钮；其他 `status` 值按 `pending` 渲染。
- 地址最多两行（`max-height` + `overflow`），不提供展开；点击只发 `clickAddress { address }`，地址为空不发。
- 「查看物流」只发 `clickLogistics { status }`，组件不跳转、不请求物流。
- 四个文本字段全空时渲染空态，不渲染确认按钮。
- 无 `loading` / `error` prop，加载与错误态由宿主在外层处理。
- 不弹 toast。

---

# 收票地址编辑 限制

- 地区选择复用 `cu-cascader`，不内嵌地址弹窗组件；地区树完全由宿主经 `regionData` 提供，组件不内置省市区数据。
- 校验只判非空（默认 `name` / `tel` / `region` / `address` 四项），手机号格式不校验。
- 校验不通过不发 `save`，错误在行内提示。
- `save` 载荷按实体 `receive-invoice` 字段输出，另带参考的 `region` 文本；`ext` 原样透传，可能为空对象。
- `addressChange` 只在级联确认时发，列间切换不发；取消只发 `addressClose`。
- `data.showSaveBtn` 置 `false` 时隐藏保存按钮（参考实现声明未消费，本仓按声明补齐）。
- `url` / `linkType` 为契约透传字段，本件未接线。
- 不请求接口、不持久化、不弹 toast。

---

# 收票人列表 限制

- 删除是显式按钮，不是参考实现的滑动操作；只发事件，不自行移除列表项。
- 选中态内部维护：点已选中项取消选中且不发 `selected`；`defaultValue` 变化时同步。
- 扩展行优先 `extends[]`，为空时只取单个 `ext`，两者不会合并渲染。
- 字段兼容参考与实体两套命名（`tel` / `phone`、`addres` / `province`+`city`+`district`+`detail`），同一行优先实体字段。
- 空列表只显示「暂无收票人」，不渲染表头或按钮。
- `url` / `linkType` 为契约透传字段，本件未接线。
- 不请求接口、不持久化、不弹 toast。

---

# 退款金额明细 限制

- 只读展示，不做重算：等式不成立时只显示「金额待核对」红字，可退上限仍按宿主传入值显示。
- 实退超过可退上限时只把数字标红，不拦截、不弹提示，是否允许提交由父级校验。
- 优惠分摊固定按商品金额占比向下取整、尾差落运费行，不支持均摊、按件分摊等其他口径。
- 金额单位固定为分，币种符号取 `shopCurrencySymbol`，不做汇率换算与多币种。
- 不请求接口、不持久化、不弹轻提示。

---

# 结果页 限制

- 不请求接口：状态、标题、明细与按钮文案全部由 props 传入，组件不发起任何请求。
- 不持久化：不写 storage、不缓存明细，页面重建即恢复 props 初始态。
- 不调用剪贴板：「复制」角标只发 `copy` 事件，复制动作由使用方实现。
- 仅用几何块与状态字表达状态，不支持图标字体或图片资源替换（可用 `icon` 插槽自行放入）。
- 不支持多主按钮：主按钮最多一个，其余动作走 `secondary` 或 `footer` 插槽。

---

# 退货物流填写 限制

- 发货日期只提供最近 7 天（单列 `cu-picker`），不能手工输入更早日期，也不做时区换算。
- `value` 同时读 `carrierCode` 与字典的 `carrier.code` 两种形态；方案写 `carrierCode`、B11 字典是 `carrier` 对象，已登记台账。
- 上传与删除受控：组件只发 `upload` / `delete-image`，不自行改 `images`，也不内置上传；宿主上传后必须回填 `images`。
- 运单号只做「≥6 位、字母数字与 `-`」的本地校验，不校验承运商规则、不查物流轨迹。
- 提交只 emit，不请求接口；`submitting=true` 时按钮禁用，重复提交由宿主用幂等键处理。
- 不写剪贴板、不弹轻提示、不持久化。

---

# 评价详情 限制

- 不请求接口、不持久化：评价数据全部由 `review` prop 驱动。
- 折叠按字数启发式：正文超 120 字、商家回复超 60 字即折叠，按 `max-height` 截断，不测量真实行数，也不渲染省略号。
- 时间只截取 ISO 串前 16 位显示 `YYYY-MM-DD HH:mm`，不做时区换算。
- 图片最多展示 9 张；超出时第 9 张叠遮罩显示「+N」，`clickImage` 只回传可见区下标。
- `liked` 受控：点击只 emit `like`，不改变自身渲染；点赞数直接取 `review.likeCount`，组件不累加。
- 不做图片预览、不播放视频（`ShopReview` 无视频字段）、不显示评价标签。
- 星级用字符 ★ / ☆，不引图标字体；不弹 toast。

---

# 发布评价 限制

- 不请求接口、不持久化、不弹 toast：校验、上传与落库都由宿主完成，组件只发事件。
- 图片列表是组件内部状态（props 无 `images` 入口，方案 7 props 面）；选图结果立即显示，`submit` 载荷带本地路径，真实上传由宿主在 `upload` 事件里完成。
- `submit` 无论校验是否通过都发；`valid` / `errors` 取自 `validateReview`，错误只在点过一次提交后就地显示。
- 校验规则：星级 1–5；文字少于 5 字报 `contentTooShort`；1–2 星时文字必填报 `contentRequiredForLowScore`；图片数超 `maxImages` 报 `imagesTooMany`；文字超 `maxLength` 报 `contentTooLong`。
- `submitting=true` 时提交点击被拦，不发 `submit`；表单关闭只发 `update:show(false)`，由宿主销毁。
- 不调剪贴板、不引图标字体（勾选用字符 `✓`）。

---

# 评价概览 限制

- 不请求接口、不持久化：评分、标签、摘要全部由 `summary` / `tags` prop 驱动。
- `summary.tags` 不消费：标签一律走 `tags` prop，避免两处来源不一致（R3-1 报告偏差）。
- 标签只取前 8 个；超出显示「更多」，`clickAll` 只发事件，组件不自行展开或跳转。
- `activeTag` 为受控值：点击只 emit `clickTag`，选中态需宿主回传；`activeTag=''` 时不选中任何标签。
- 星级取 `Math.floor(score + 0.5)` 后由只读 `cu-rate` 渲染，不支持半星。
- 首条摘要固定两行高度截断，不渲染省略号；无 `summary.latest.content` 时整块隐藏。
- 不展示各星级占比条（方案 §6.2 提到的占比能力未实现，见 R3-1 报告偏差）。

---

# 横向滚动 限制

- 不请求接口：子元素与数据全部由使用方提供，容器不发起任何请求。
- 不持久化：不记录滚动位置，页面重建即回到最左端。
- 不检测「是否还有更多」：`scrollRight` 只在触底时抛出，加载与分页由使用方实现。
- 不支持纵向滚动与吸顶：只处理横向 `<scroll-view>`。
- 仅支持一个遮罩，遮罩内容可用 `mask` 插槽替换，不提供第二套箭头或进度条样式。

---

# 搜索历史 限制

- 不请求接口：历史与发现全部由 `recentSearchData` / `searchDiscoverData` 驱动，删除只 emit，由宿主更新数据。
- 不持久化：不写 storage、不缓存搜索词，页面重建即由宿主重新下发数据。
- 图标不引 `cu-icon`：返回 / 删除 / 显隐四个入口按「`*Url` 图片优先、`*Text` 字符兜底」渲染，字符字形（`‹` / `✕` / `◉` / `◎`）的真机显示需按字体核验。
- `deleteType='single'` 首点删除图标只进入删除态，不直接清空；`deleteType='all'` 点删除图标直接发 `delete`。
- `recentSearchCollapse` 以固定 8 条近似「两行」，参考实现源码未消费该 prop；展开 / 收起只改内部状态。
- `clickRightInIcon` 与 `refresh` 只声明不触发：本仓无拍照与刷新入口。
- 文本 prop 传空串一律回退 locale 词条，回退后无法再通过空串显式关闭 `noDiscoverDataText`。

---

# 搜索联想 限制

- 不请求接口、不做防抖：联想数据全部由 `suggests` prop 驱动，输入只 emit `update:keyword`，请求与防抖由宿主负责。
- 不持久化：不写 storage、不缓存联想结果。
- 高亮只支持单一命中段：按 `highlight` 在 `text` 中的首次出现拆成前段 / 命中段 / 后段；多处命中只高亮第一处。
- `maxHistory` 只约束历史分组；`hot` 与 `suggest` 分组不受限。
- 有输入且无 `suggest` 项时保留末尾固定行「搜索 “{keyword}”」，不会编造联想词。
- 不弹 toast、不自带搜索按钮跳转。

---

# 客服入口卡 限制

- 只识别 `online` / `busy` / `offline` 三种状态，未知值按 `online` 渲染，不做自定义状态文案。
- `serviceType` 只影响类型文案与电话按钮是否显示；`online` 档即使传了 `phone` 也不显示电话按钮。
- 电话联系只 `emit('call')`，不调 `uni.makePhoneCall`，也不做号码格式校验，拨号与失败提示由宿主负责。
- 店名单行截断，不提供两行或多行模式；头像为空时用名称首字回退，不生成占位图。
- 排队人数与在线人数只显示数值文案，不提供排队进度 / 预计等待时间。
- 不请求接口、不持久化、不弹 toast、不 import 兄弟 `cu-shop-*`。

---

# 服务保障 限制

- 不请求接口、不持久化：标签数据全部由 `promises` prop 驱动。
- 展开只改内部状态：点「更多」后展开全部并发 `more`，刷新数据后恢复折叠。
- `maxVisible` 为 0 或负数时按 1 处理，不会渲染空行。
- 标签文案超 8 字截断并补「…」，完整文案需宿主自行展示。
- `showDetail=false` 时标签点击不发 `click`，标签也没有 hover 态。
- 说明弹层不在本件内实现：接 `click` 后由宿主用 `cu-popup` 一类容器弹出。
- 不检查 `type` 取值，未知类型照常渲染标签文本。

---

# 客服评价 限制

- 星级与标签均为受控值：组件只发 `update:*`，不自行保存评分与选中状态。
- 标签最多 3 个，第 4 个会替换最早选中的标签；不支持取消上限或改为单选。
- `readonly` 只做展示态，不支持在只读态补评、修改评分或追评。
- 感谢态固定 1.5 秒后自动关闭；成功与否由宿主以 `submitting` / 关闭时机表达，组件不请求接口、不判定业务成功。
- 文字评价为空也允许提交（`valid` 恒为 `true`），最低字数校验由宿主负责。
- 匿名说明按 `anonymous` 显示「匿名评价 / 实名评价」，不控制后端字段。
- 不请求接口、不持久化、不弹 toast、不 import 兄弟 `cu-shop-*`。

---

# 结算栏 限制

- 金额只展示不重算：`totalFen` 由宿主从已选行汇总后传入，组件不做加减、不读购物车数据。
- 参考实现的 6 个 `customXxx` 插槽改具名插槽：`customSelectAll` → `prefix`、`customWarning` → `tip`、`customTotal` → `total`、`customTotalPrice` → `extra`、`customTotalExtra` → `footer`、`customButton` → `button`。
- 件数后缀走 `cuShopTf('shop.settleBar.count')`；`noCount=true`，或 `showZero=false` 且 `settleCount<=0` 时不拼后缀。
- `disabled` / `loading` 只拦兜底按钮：替换成 `button` 插槽时，拦截逻辑由宿主负责；`loading=true` 时按钮文案切「结算中…」。
- 全选是受控的：兜底 `cu-checkbox` 只把新值经 `selectAll` 抛出，组件不自行翻转 `isCheckedAll`。
- 栏体 `position: fixed`，不占文档流；`placeholder=true` 补 120rpx 等高占位，安全区同时作用于栏体与占位块。
- 同一页面只挂一个吸底件；不请求接口、不持久化、不弹 toast。

---

# 店铺卡 限制

- 不请求接口、不持久化：店铺数据全部取 `shop` prop，关注态由 `followed` 受控，点击只 emit `follow`。
- 粉丝数只支持「万」一级单位：≥10000 时截断到一位小数（不四舍五入），不显示「亿」。
- 头像只取 `logoUrl`：无地址时用店名首字占位，不内置默认图。
- 关注按钮用 `@tap.stop` 阻止冒泡，点关注不触发整卡 `click`；「进店」同理。
- 不弹 toast、不做关注动画。

---

# 商品规格选择 限制

- 不请求接口：规格数据全部由 `goods` / `sku` prop 驱动，不发起任何请求。
- 不持久化：不写 storage、不缓存选中组合与数量，页面重建即回到 props 初始态。
- 不本地改选中：点击规格只 emit `selectSku`，选中态真源是 `groups[].values[].isSelected`。
- 仅按 `sku.uts` 的 `isSkuOptionEnabled` 判定可选性，不自行推断库存与组合规则。
- 不自动选中规格：未命中组合时价格显示区间，不默认选第一个 SKU。
- 不处理库存校验与下单动作：底部按钮只 emit `clickBtnOperate`，由宿主校验与跳转。

---

# 结果排序栏 限制

- 不做吸顶：`position: sticky` 在 App 端失效，需要吸顶时由宿主外层容器负责。
- 不请求接口、不持久化：排序状态全部由 `value` / `priceOrder` 受控，点击只 emit。
- 价格档连点只在 `asc` / `desc` 间切换，不产生第三态。
- 未知 `value` 不选中任何一档，也不回退到默认档（用于暴露宿主传值错误）。
- 标签文案固定走 locale，不接收自定义文案 prop。

---

# 账户头部 限制

- 不做登录：`click-login` / `click-avatar` / `click-member` / `click-setting` 只 emit，不跳页、不调任何登录 API。
- 不接管订单入口数据：宫格只渲染 `orderEntries` 前 4 条非 `all` 项，不自行按订单状态取数、不补「待付款 / 待发货 / 待收货 / 待评价」四格缺位。
- 不做等级进度：`ShopUser.memberLevel` / `memberGrowth` / `memberNextGrowth` 三字段本件不读，成长值进度是 `cu-shop-member-card` 的职责。
- 不自行脱敏：手机号一律交 `utils/address.uts` 的 `maskPhone`，本件不拼星号、不校验号码格式。
- 不写 CSS 背景：背景只能由 `background` 插槽提供（静态门 S2 禁 `background-image`），本件不引 `cu-icon`、会员标识只用文字徽标。
- 角标无数值上限处理：`count` 取整后原样显示，不折叠成「99+」。
- 不请求接口、不持久化、不弹 toast；`loading` 替换整个主体（含宫格），只保留 `background` 插槽。

---

# 核销码 限制

- 只读 6 个 props，不请求接口、不持久化；码与二维码均由宿主下发。
- 二维码只渲染 `qrUrl` 图片，不生成二维码、不引第三方库；`qrUrl` 为空时不渲染图片区。
- `code` 只按空格分组展示，每 4 位一组；`copy` 载荷是去掉空格后的数字，组件不调剪贴板。
- `status` 只认 `valid` / `used` / `expired` 三值，未知值按 `valid` 渲染。
- `expiresAt` 是毫秒时间戳；`<=0` 不显示倒计时。倒计时归零只发 `expired`，组件不改 props，本地置灰罩。
- `expired` 由内部 `cu-count-down` 的 `finish` 触发，宿主切换 `status='expired'` 前灰罩已生效。
- 不做亮度调节，`brightnessTip` 只控制文案显隐。
- 不弹 toast。

---

# 钱包余额卡 限制

- 只渲染余额与冻结两个数：`ShopWallet` 的 `updatedAt` / `canWithdraw` / `withdrawTip` 不在卡面 5 条 props 内，本件不读、不渲染，也不为它们加 prop。
- 不接支付：`recharge` / `click-detail` 只 emit，不调接口、不跳页、不写存储、不弹 toast。
- 充值按钮的主/次级只看 `balanceFen` 是否为 0，不可配；`showRecharge=false` 时整按钮消失，不留占位。
- 冻结行只在 `frozenFen > 0` 时出现；冻结与余额不相加、不校验「冻结 + 余额 ≤ 总额」。
- 金额格式化唯一走 `formatFen`：组件不自行除 100、不自行拼货币符号；货币符号取 `shopCurrencySymbol`，本件不提供覆盖入口。
- `loading` 只替换金额、冻结、操作三行，卡头标签行与 `extra` / `footer` 插槽仍渲染。
- 负数分不夹到 0：`balanceFen` / `frozenFen` 传负值按 `formatFen` 的结果原样显示。
