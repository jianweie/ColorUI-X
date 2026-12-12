# ColorUI-Bingo-X Props 汇总

按组件汇总全部公开 props / events / methods / slots；逐件详情与示例见 `docs/01-交付与接入/bingo-api/<slug>.md`，实体类型见 `types.uts`。

## 通用约定

- 组件不提供 `custom-style` / `custom-class` 透传；需要外框样式时由宿主在组件外再包一层 `view`。
- 颜色不通过 props 传，统一由页面根节点的主题类与 `--cu-bingo-*` 语义变量决定。
- 列表类 prop 的元素按对象读取，宿主传 `UTSJSONObject[]` 即可。

## Props（131 条）

| 组件 | prop | 类型 | 默认值 | 说明 |
|---|---|---|---|---|
| `cu-bingo-turntable` | `prize-list` | `Array` | `[]` | 2–12 项；空列表只显示底盘、不旋转 |
| `cu-bingo-turntable` | `prize-index` | `Number` | `-1` | 目标扇区 0–N-1；`-1` 随机 |
| `cu-bingo-turntable` | `turns-number` | `Number` | `5` | 基础整圈数 |
| `cu-bingo-turntable` | `duration` | `Number` | `5000` | 旋转总时长（ms）；`<= 0` 直接落到目标 |
| `cu-bingo-turntable` | `lock-time` | `Number` | `0` | 停稳后的锁定时间（ms）；期间点击中心只发 `lock` |
| `cu-bingo-turntable` | `size` | `String` | `'300px'` | 转盘直径 |
| `cu-bingo-turntable` | `pointer-image` | `String` | `''` | 指针图；空串用内置 CSS 三角 |
| `cu-bingo-turntable` | `pointer-size` | `String` | `'40px'` | 指针尺寸 |
| `cu-bingo-turntable` | `sector-colors` | `Array` | `[]` | 扇区颜色按序循环；空数组用内置金 / 橙交替 |
| `cu-bingo-turntable` | `label-color` | `String` | `''` | 扇区文字颜色；空串用 `#5A3A00` |
| `cu-bingo-turntable` | `font-size` | `String` | `'12px'` | 扇区文字字号 |
| `cu-bingo-turntable` | `hub-text` | `String` | `''` | 中心圆文字 |
| `cu-bingo-turntable` | `hub-image` | `String` | `''` | 中心圆图片；非空时覆盖 `hub-text` |
| `cu-bingo-marquee` | `prize-list` | `Array` | `[]` | 最多 8 项；不足 8 项时后面的格子留空但仍参与跑动 |
| `cu-bingo-marquee` | `prize-index` | `Number` | `-1` | 目标格 0–7；`-1` 随机 |
| `cu-bingo-marquee` | `speed` | `Number` | `150` | 起始步进间隔（ms），越小越快 |
| `cu-bingo-marquee` | `circle` | `Number` | `30` | 加速段步数 |
| `cu-bingo-marquee` | `turns-number` | `Number` | `2` | 减速段额外整圈数 |
| `cu-bingo-marquee` | `width` | `String` | `'300px'` | 整体宽（含 8 格与中心按钮） |
| `cu-bingo-marquee` | `height` | `String` | `'300px'` | 整体高 |
| `cu-bingo-marquee` | `start-text` | `String` | `'开始\n抽奖'` | 中心按钮文字，`\n` 换行 |
| `cu-bingo-marquee` | `bg-color` | `String` | `''` | 外框底色；空串走 token |
| `cu-bingo-marquee` | `item-color` | `String` | `''` | 格子底色；空串走内置浅金 |
| `cu-bingo-marquee` | `active-color` | `String` | `''` | 高亮格底色；空串走 token 主色 |
| `cu-bingo-marquee` | `disabled` | `Boolean` | `false` | 禁用开始按钮 |
| `cu-bingo-square-nine` | `prize-list` | `Array` | `[]` | 8 项，第 i 项是第 i 张卡的奖品；不足 8 项时后面的卡为空卡 |
| `cu-bingo-square-nine` | `card-image` | `String` | `''` | 卡背图；空串用内置纯色卡背 + `?` |
| `cu-bingo-square-nine` | `card-width` | `String` | `'80px'` | 单卡宽（只解析 `px` 数值，非法值按 80 兜底） |
| `cu-bingo-square-nine` | `card-height` | `String` | `'80px'` | 单卡高（同上） |
| `cu-bingo-square-nine` | `shuffle-duration` | `Number` | `1500` | 洗牌总时长（ms），平均分给每一轮；`0` 立即完成 |
| `cu-bingo-square-nine` | `shuffle-rounds` | `Number` | `2` | 换位轮数，最小值 1 |
| `cu-bingo-square-nine` | `flip-duration` | `Number` | `500` | 单卡翻开时长（ms） |
| `cu-bingo-square-nine` | `disabled` | `Boolean` | `false` | 禁用开始与翻牌 |
| `cu-bingo-scratch-card` | `width` | `String` | `'300px'` | 卡片宽 |
| `cu-bingo-scratch-card` | `height` | `String` | `'120px'` | 卡片高 |
| `cu-bingo-scratch-card` | `cover-color` | `String` | `'#C5C5C5'` | 涂层颜色 |
| `cu-bingo-scratch-card` | `cover-image` | `String` | `''` | 涂层图；画在涂层色之上，载入失败保留纯色 |
| `cu-bingo-scratch-card` | `background-color` | `String` | `'#FFFFFF'` | 奖项层背景色 |
| `cu-bingo-scratch-card` | `reveal-ratio` | `Number` | `0.5` | 刮开比例阈值 0–1；`<= 0` 表示第一次有效刮动即揭开 |
| `cu-bingo-scratch-card` | `brush-size` | `Number` | `20` | 笔刷直径（px）；`<= 0` 按 20 处理 |
| `cu-bingo-scratch-card` | `font-size` | `String` | `'20px'` | `content` 文字字号 |
| `cu-bingo-scratch-card` | `disabled` | `Boolean` | `false` | 禁止刮开与点击揭开 |
| `cu-bingo-scratch-card` | `content` | `String` | `''` | 纯文字 / 富文本内容；非空时忽略默认插槽 |
| `cu-bingo-gift-box` | `prize-list` | `Array` | `[]` | 取 `prize-index` 对应项展示；空列表只开盒不露奖 |
| `cu-bingo-gift-box` | `prize-index` | `Number` | `-1` | 展示哪一项；`-1` 随机 |
| `cu-bingo-gift-box` | `box-image` | `String` | `''` | 闭合盒图；空串用 CSS 礼盒 |
| `cu-bingo-gift-box` | `open-image` | `String` | `''` | 开盖后盒身图；空串沿用 `box-image` |
| `cu-bingo-gift-box` | `lid-image` | `String` | `''` | 独立盒盖图；空串时盒盖与盒身同图，开盖只位移、不旋转 |
| `cu-bingo-gift-box` | `box-width` | `String` | `'160px'` | 礼盒宽 |
| `cu-bingo-gift-box` | `box-height` | `String` | `'160px'` | 礼盒高 |
| `cu-bingo-gift-box` | `duration` | `Number` | `1200` | 开盒总时长（ms） |
| `cu-bingo-gift-box` | `init-prize` | `Boolean` | `false` | `true` 时首屏就展示奖品，点击只做开盖装饰 |
| `cu-bingo-gift-box` | `disabled` | `Boolean` | `false` | 禁用点击 |
| `cu-bingo-lotto-roll` | `prize-list` | `Array` | `[]` | 奖品池；元素为 `{ id, name, image, color }`（`BingoPrize`） |
| `cu-bingo-lotto-roll` | `prize-index` | `Number` | `-1` | 所有列的统一落点；`-1` 或越界时随机 |
| `cu-bingo-lotto-roll` | `prize-index-list` | `Array` | `[]` | 逐列落点，优先级高于 `prize-index`；不足的列继续向下回退 |
| `cu-bingo-lotto-roll` | `reel-count` | `Number` | `3` | 列数 1–5；超出范围按 1 / 5 截断 |
| `cu-bingo-lotto-roll` | `visible-count` | `Number` | `3` | 可见行数，最小 1；中心行 = `floor((visibleCount - 1) / 2)` |
| `cu-bingo-lotto-roll` | `item-height` | `String` | `'60px'` | 每行高（px），动画位移按该常量计算 |
| `cu-bingo-lotto-roll` | `reel-width` | `String` | `'80px'` | 每列宽（px）；整体宽 = `reel-count × reel-width` |
| `cu-bingo-lotto-roll` | `duration` | `Number` | `6000` | 第 1 列滚动时长（ms） |
| `cu-bingo-lotto-roll` | `stagger` | `Number` | `2000` | 相邻列的停止间隔（ms）；第 i 列时长 = `duration + i × stagger` |
| `cu-bingo-lotto-roll` | `turns-number` | `Number` | `3` | 落点前额外滚过的整圈数 |
| `cu-bingo-lotto-roll` | `disabled` | `Boolean` | `false` | 禁用开始 |
| `cu-bingo-hiteggs` | `prize-list` | `Array` | `[]` | 奖池；蛋数 = 列表长度（最多 12），空列表渲染 1 个占位蛋 |
| `cu-bingo-hiteggs` | `prize-index` | `Number` | `-1` | 预置中奖蛋位；`-1` 时点哪枚出哪枚的奖品 |
| `cu-bingo-hiteggs` | `columns` | `Number` | `3` | 每行蛋数；间距用 `margin`，不用 `gap` |
| `cu-bingo-hiteggs` | `egg-width` | `String` | `'80px'` | 单枚蛋宽 |
| `cu-bingo-hiteggs` | `egg-height` | `String` | `'80px'` | 单枚蛋高 |
| `cu-bingo-hiteggs` | `intact-image` | `String` | `''` | 完整蛋图；空串用 CSS 蛋形兜底 |
| `cu-bingo-hiteggs` | `broken-image` | `String` | `''` | 破壳图；空串用内置裂纹层 |
| `cu-bingo-hiteggs` | `hammer-image` | `String` | `''` | 锤子图；空串不显示锤子，直接裂开 |
| `cu-bingo-hiteggs` | `duration` | `Number` | `600` | 单次砸蛋总时长（ms） |
| `cu-bingo-hiteggs` | `disabled` | `Boolean` | `false` | 整组禁用 |
| `cu-bingo-gift-rain` | `stage-width` | `String` | `'375px'` | 舞台宽 |
| `cu-bingo-gift-rain` | `stage-height` | `String` | `'500px'` | 舞台高；红包 `top` 超过该值即出界移除（不计命中） |
| `cu-bingo-gift-rain` | `rain-time` | `Number` | `30000` | 总时长（ms）；到点停止生成、清场并发 `game-over` |
| `cu-bingo-gift-rain` | `rain-num` | `Number` | `5` | 每批生成数量；同批横向分散并带 ±16px 抖动 |
| `cu-bingo-gift-rain` | `spawn-interval` | `Number` | `1000` | 每批间隔（ms）；`<= 0` 按 1000 处理 |
| `cu-bingo-gift-rain` | `rain-image` | `String` | `''` | 红包图；空串用内置 CSS 红包（红底 + 金色横条 + 圆形封口） |
| `cu-bingo-gift-rain` | `rain-width` | `String` | `'50px'` | 单个红包宽 |
| `cu-bingo-gift-rain` | `rain-height` | `String` | `'50px'` | 单个红包高 |
| `cu-bingo-gift-rain` | `speed` | `Number` | `180` | 下落速度（px/s），每个红包随机 ±20% |
| `cu-bingo-gift-rain` | `max-packets` | `Number` | `20` | 同屏上限；已满时本批直接跳过 |
| `cu-bingo-gift-rain` | `frame-interval` | `Number` | `16` | ticker 间隔（ms），挂载时读取；低端机可调 33 |
| `cu-bingo-gift-rain` | `prize-list` | `Array` | `[]` | 可选；非空时红包按生成序循环携带奖品，`hit.prize` 回传对应对象 |
| `cu-bingo-gift-rain` | `disabled` | `Boolean` | `false` | 禁用点击（雨仍照常下落，命中不计数） |
| `cu-bingo-luck-shake` | `prize-list` | `Array` | `[]` | 奖品池；元素为 `{ id, name, image, color }`（`BingoPrize`）；空列表时点击无反应 |
| `cu-bingo-luck-shake` | `prize-index` | `Number` | `-1` | 预置落点；`-1` 或越界时随机 |
| `cu-bingo-luck-shake` | `top-image` | `String` | `''` | 上半图；空串用金色块 +「摇一摇」兜底 |
| `cu-bingo-luck-shake` | `bottom-image` | `String` | `''` | 下半图；空串用橙色块 +「点击或摇动」兜底 |
| `cu-bingo-luck-shake` | `width` | `String` | `'200px'` | 组件宽 |
| `cu-bingo-luck-shake` | `height` | `String` | `'160px'` | 组件高；分离位移按 `height / 2` 计算 |
| `cu-bingo-luck-shake` | `shake-count` | `Number` | `5` | 开奖所需有效摇动次数；小于 1 按 1 处理 |
| `cu-bingo-luck-shake` | `shake-distance` | `String` | `'12px'` | 单次抖动位移幅度 |
| `cu-bingo-luck-shake` | `shake-duration` | `Number` | `120` | 单次抖动往返时长（ms）；小于等于 0 按 120 |
| `cu-bingo-luck-shake` | `reveal-duration` | `Number` | `600` | 分离 + 淡入总时长（ms）；0 表示立即完成 |
| `cu-bingo-luck-shake` | `auto-start` | `Boolean` | `true` | 首次点击是否自动进入计数；`false` 须先调 `start()` |
| `cu-bingo-doll-machine` | `prize-list` | `Array` | `[]` | 至少 4 项；不足 8 项时其余格位留空 |
| `cu-bingo-doll-machine` | `prize-index` | `Number` | `-1` | 抓取目标 0–N-1；`-1` 或越界随机 |
| `cu-bingo-doll-machine` | `machine-width` | `String` | `'300px'` | 机身宽；奖品区 4 列，列宽 = 机身宽 / 4 |
| `cu-bingo-doll-machine` | `machine-height` | `String` | `'360px'` | 机身总高 |
| `cu-bingo-doll-machine` | `claw-image` | `String` | `''` | 常态爪图；空串用内置 CSS 爪 |
| `cu-bingo-doll-machine` | `claw-active-image` | `String` | `''` | 抓取态爪图；空串沿用 `claw-image` |
| `cu-bingo-doll-machine` | `prize-size` | `String` | `'40px'` | 单个奖品尺寸 |
| `cu-bingo-doll-machine` | `move-duration` | `Number` | `1200` | 水平移动时长（ms） |
| `cu-bingo-doll-machine` | `drop-duration` | `Number` | `900` | 下降时长（ms） |
| `cu-bingo-doll-machine` | `grab-duration` | `Number` | `600` | 抓取停留时长（ms） |
| `cu-bingo-doll-machine` | `lift-duration` | `Number` | `1200` | 上升 + 移动到出货口时长（ms） |
| `cu-bingo-doll-machine` | `chute-position` | `String` | `'right'` | 出货口位置：`left` / `right` |
| `cu-bingo-doll-machine` | `disabled` | `Boolean` | `false` | 禁用开始 |
| `cu-bingo-shake-dice` | `dice-count` | `Number` | `1` | 骰子颗数 1–3；越界夹取 |
| `cu-bingo-shake-dice` | `result` | `Number` | `-1` | 预定点数 1–6；`-1` 随机；多颗且无 `result-list` 时每颗都取该值 |
| `cu-bingo-shake-dice` | `result-list` | `Array` | `[]` | 逐颗结果；非空时优先于 `result`，不足的颗数按「`result` → 随机」补齐 |
| `cu-bingo-shake-dice` | `duration` | `Number` | `3000` | 总摇动时长（ms） |
| `cu-bingo-shake-dice` | `settle-duration` | `Number` | `400` | 末尾定格缓冲时长（ms）；抖动幅度在这段时间内线性收敛到 0 |
| `cu-bingo-shake-dice` | `size` | `String` | `'72px'` | 单颗边长 |
| `cu-bingo-shake-dice` | `face-color` | `String` | `''` | 骰面底色；空串走 `--cu-bg-surface` |
| `cu-bingo-shake-dice` | `dot-color` | `String` | `''` | 点数颜色；空串走 `--cu-text-main` |
| `cu-bingo-shake-dice` | `shake-distance` | `String` | `'10px'` | 抖动幅度（px） |
| `cu-bingo-guess-gift` | `prize` | `Object` | `{}` | 隐藏奖品 `{ id, name, image, color }`；空对象等同无奖品（方案表写 `null`，实现以空对象承载，避免 App 端 null prop 反射问题） |
| `cu-bingo-guess-gift` | `prize-index` | `Number` | `-1` | 奖品初始所在碗 0–N-1；`-1` 或越界随机 |
| `cu-bingo-guess-gift` | `bowl-count` | `Number` | `3` | 碗数，夹到 2–5 |
| `cu-bingo-guess-gift` | `bowl-image` | `String` | `''` | 碗图；空串用内置 CSS 碗 |
| `cu-bingo-guess-gift` | `bowl-width` | `String` | `'80px'` | 单碗宽；碗高 = 宽 × 0.62 |
| `cu-bingo-guess-gift` | `bowl-gap` | `String` | `'20px'` | 碗间距；允许 `0px` |
| `cu-bingo-guess-gift` | `raise-height` | `String` | `'50px'` | 抬碗高度 |
| `cu-bingo-guess-gift` | `shuffle-count` | `Number` | `20` | 换位次数；`0` 直接进入待选 |
| `cu-bingo-guess-gift` | `shuffle-interval` | `Number` | `500` | 单次换位时长（ms）；`0` 表示瞬时换完 |
| `cu-bingo-guess-gift` | `raise-duration` | `Number` | `300` | 抬碗时长（ms）；`0` 直接抬到顶 |
| `cu-bingo-guess-gift` | `disabled` | `Boolean` | `false` | 禁用开始与选择 |

## Events（30 条）

| 组件 | event | 载荷 | 说明 |
|---|---|---|---|
| `cu-bingo-turntable` | `start` | `{ index }` | 开始旋转；`index` 为最终落点 |
| `cu-bingo-turntable` | `end` | `{ index, prize }` | 停稳，指针指向目标扇区；`prize` 为目标奖品对象 |
| `cu-bingo-turntable` | `lock` | 无 | 锁定期间点击中心圆；每次点击发一次 |
| `cu-bingo-marquee` | `start` | `{ index }` | 开始跑动；`index` 为最终落点 |
| `cu-bingo-marquee` | `end` | `{ index, prize }` | 停在目标格，高亮保持；`prize` 为空位时为 `null` |
| `cu-bingo-square-nine` | `start` | `{ index: -1 }` | 开始洗牌；`index` 恒为 -1（本件无落点概念） |
| `cu-bingo-square-nine` | `hit` | `{ index }` | 用户点中第 `index` 张卡（数据下标），只发一次 |
| `cu-bingo-square-nine` | `end` | `{ index, prize }` | 翻牌完成；`prize` 为 `prize-list[index]`，空卡为 `null` |
| `cu-bingo-scratch-card` | `start` | `{ index: -1 }` | 第一次有效刮动；同一次生命周期只发一次 |
| `cu-bingo-scratch-card` | `open` | 无 | 达到阈值或调用 `reveal()`，`open` 只发一次；本件没有 `end` |
| `cu-bingo-gift-box` | `start` | `{ index }` | 开始开盒；`index` 为本次展示的奖品下标，空奖池为 `-1` |
| `cu-bingo-gift-box` | `end` | `{ index, prize }` | 开盒完成，奖品已展示；`prize` 为空奖池时为 `null` |
| `cu-bingo-lotto-roll` | `start` | `{ index }` | 开始滚动；`index` 为第 1 列落点 |
| `cu-bingo-lotto-roll` | `end` | `{ index, prize, indices, prizes }` | 最后一列停稳后触发一次；`indices` 为逐列落点，`prizes` 为逐列奖品副本（同一奖品落在多列时也是独立对象） |
| `cu-bingo-hiteggs` | `hit` | `{ index }` | 用户点中某枚蛋的瞬间 |
| `cu-bingo-hiteggs` | `start` | `{ index }` | 动画开始；用户点击时与 `hit` 同帧，程序化 `start()` 时只发它 |
| `cu-bingo-hiteggs` | `end` | `{ index, prize }` | 破壳完成，奖品落定；`prize` 为奖品对象，空奖池为 `null` |
| `cu-bingo-gift-rain` | `start` | `{ index: -1 }` | 开始下雨；每次 `start()` 成功调用发一次 |
| `cu-bingo-gift-rain` | `hit` | `{ index, prize }` | 点中一个红包；`index` 为携带的奖品下标，无 `prize-list` 时为红包生成序号（0 起）；`prize` 在无奖品池时为 `null` |
| `cu-bingo-gift-rain` | `game-over` | `{ hits }` | 时间到或 `stop()` 收尾；清场后只发一次，`hits` 为本次实际命中数 |
| `cu-bingo-luck-shake` | `start` | `{ index }` | 首次有效摇动时触发一次；`index` 为已解析的落点 |
| `cu-bingo-luck-shake` | `hit` | `{ index }` | 每次有效摇动触发；`index` 为当前累计次数（从 1 开始） |
| `cu-bingo-luck-shake` | `end` | `{ index, prize }` | 分离淡入结束后触发一次；`prize` 为落点奖品副本 |
| `cu-bingo-doll-machine` | `start` | `{ index }` | 开始移动；`index` 为抓取目标 |
| `cu-bingo-doll-machine` | `end` | `{ index, prize }` | 奖品落进出货口；`prize` 为目标奖品对象 |
| `cu-bingo-shake-dice` | `start` | `{ index: -1 }` | 开始摇动 |
| `cu-bingo-shake-dice` | `end` | `{ index, prize: null, faces: number[] }` | 定格；`faces` 为逐颗点数（长度 = `dice-count`），`index` 取第一颗点数 |
| `cu-bingo-guess-gift` | `start` | `{ index }` | 换位开始；`index` 为奖品所在碗（从 0 起，左→右） |
| `cu-bingo-guess-gift` | `select` | `{ index, hit }` | 用户选中第 index 个碗（可视位置），`hit` 是否选对；每次选择只发一次 |
| `cu-bingo-guess-gift` | `end` | `{ index, prize }` | 抬碗完成；`index` 为奖品所在碗，`prize` 为奖品对象；**未中时 `prize` 仍回传正确答案** |

## Methods（27 条）

| 组件 | method | 签名 | 说明 |
|---|---|---|---|
| `cu-bingo-turntable` | `start` | `start(index: number = -1): boolean` | 程序化旋转；`index` 越界按随机处理。返回 `true` 表示已接受，`false` 表示被忽略（运行中 / 奖品列表为空） |
| `cu-bingo-turntable` | `reset` | `reset()` | 回 0°、清锁定与目标，不改变 `prize-index` |
| `cu-bingo-marquee` | `start` | `start(index: number = -1): boolean` | 程序化开始；`index` 越界按随机处理。返回 `true` 表示已接受，`false` 表示被忽略（运行中或 `disabled`） |
| `cu-bingo-marquee` | `reset` | `reset()` | 回初始格、清高亮，不改变 `prize-index` |
| `cu-bingo-square-nine` | `start` | `start()` | 开始洗牌；洗牌中与翻牌中调用无效 |
| `cu-bingo-square-nine` | `reset` | `reset()` | 8 张卡回卡背、摆位回初始、清结果 |
| `cu-bingo-scratch-card` | `reset` | `reset()` | 重绘涂层、清空网格与事件计数，可再次刮开并再次 `open` |
| `cu-bingo-scratch-card` | `reveal` | `reveal()` | 直接揭开（`reveal-ratio` 判定跳过） |
| `cu-bingo-gift-box` | `start` | `start(index: number = -1): boolean` | 程序化开盒；`index` 越界回退 `prize-index` / 随机。返回 `true` 表示已接受，`false` 表示被忽略（运行中或 `disabled`） |
| `cu-bingo-gift-box` | `reset` | `reset()` | 盒盖复位、奖品隐藏；`init-prize=true` 时回到露奖静止态 |
| `cu-bingo-lotto-roll` | `start` | `start(indices: number[] = []): boolean` | 程序化开始；`indices` 优先于 `prize-index-list` / `prize-index`；运行中或禁用返回 `false` |
| `cu-bingo-lotto-roll` | `reset` | `reset()` | 停表并回到静止态（首项居中），不改 props |
| `cu-bingo-hiteggs` | `start` | `start(index: number = -1): boolean` | 程序化砸一枚；`index` 越界或已破壳时回退随机一枚未破的蛋。返回 `true` 表示已接受，`false` 表示被忽略（运行中、`disabled` 或已无完整蛋） |
| `cu-bingo-hiteggs` | `reset` | `reset()` | 全部复原、清锤子与锁定 |
| `cu-bingo-gift-rain` | `start` | `start(): boolean` | 重置计数并开始；运行中调用返回 `false`，不重复发 `start` |
| `cu-bingo-gift-rain` | `stop` | `stop(): boolean` | 提前结束：停止生成、清场、发 `game-over`；未运行返回 `false` |
| `cu-bingo-gift-rain` | `reset` | `reset()` | 静默归零：停 ticker、清空红包与计数，不发任何事件 |
| `cu-bingo-luck-shake` | `start` | `start(): void` | 预置为可计数态（`idle → ready`），本次不计数；`auto-start=false` 时用于首点前解锁 |
| `cu-bingo-luck-shake` | `shake` | `shake(): void` | 等价一次有效摇动；宿主接加速度计后可调用 |
| `cu-bingo-luck-shake` | `reset` | `reset(): void` | 停表并回到静止态（计数、位移、奖品透明度全部清零），不改 props |
| `cu-bingo-doll-machine` | `start` | `start(index: number = -1): boolean` | 开始抓取；`index` 越界按随机处理。返回 `true` 表示已接受，`false` 表示被忽略（运行中 / 禁用 / 奖品列表为空） |
| `cu-bingo-doll-machine` | `reset` | `reset()` | 奖品归位、爪子回左上、清目标与事件计数 |
| `cu-bingo-shake-dice` | `start` | `start(faces: number[] = []): boolean` | 程序化摇动；`faces` 可临时覆盖本次结果，缺的颗数按 `result-list` → `result` → 随机补齐；已受理返回 `true`，正在摇动被忽略时返回 `false` |
| `cu-bingo-shake-dice` | `reset` | `reset(): void` | 停止并回到 1 点静止态 |
| `cu-bingo-guess-gift` | `start` | `start(prizeIndex: number = -1): boolean` | 开始换位；显式 `prizeIndex` 与 `prize-index` 都无效时随机。返回 `true` 表示已接受，`false` 表示被忽略（禁用 / 换位中 / 待选中 / 抬碗中） |
| `cu-bingo-guess-gift` | `stop` | `stop()` | 立即停止换位进入待选；不在换位中时无操作 |
| `cu-bingo-guess-gift` | `reset` | `reset()` | 所有碗落下、奖品回到 `prize-index` 碗下（`-1` 随机）；不改变 prop |

## Slots（5 条）

| 组件 | slot | 说明 |
|---|---|---|
| `cu-bingo-turntable` | `pointer` | 替换指针节点；提供后 `pointer-image` 失效 |
| `cu-bingo-marquee` | `start` | 替换中心按钮内容；提供后 `start-text` 不生效，点击仍由组件接管 |
| `cu-bingo-square-nine` | `start` | 替换中心开始按钮内容；点击仍由组件接管 |
| `cu-bingo-scratch-card` | `默认插槽` | 自定义奖项层；`content` 非空时不渲染 |
| `cu-bingo-gift-box` | `默认插槽` | 自定义奖品层内容。`prize-list` 非空时渲染内置奖品，插槽不渲染；空列表时渲染插槽，未传则为空，只开盒不露奖。 |
