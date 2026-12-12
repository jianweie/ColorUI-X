# 评论 限制

- 不请求接口、不持久化：数据全部由 `info` / `images` / `videos` / `follow` prop 驱动。
- 不播放视频：字典 `ShopComment.videos` 为 URL 数组且无封面字段，视频位渲染深色块 + 「▶ 视频」占位，点击只 emit `clickVideo`，宿主自行接播放器。
- 图片最多取 9 张；`imagesRows='multi'` 为三列九宫格，`'one'` 为单行横滑。
- `lines` 截断按 40rpx 行高换算最大高度，不渲染省略号；`lines <= 0` 不截断。
- 星级用字符 ★ / ☆，`score` 四舍五入取整，不引图标字体。
- 点赞态与点赞数由 `info` 提供，组件不自行翻转、不累加。
- `operation` 中未知类型按钮原样显示类型名，不隐藏、不报错。
