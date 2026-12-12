# 售后详情 限制

- 进度节点元素按字典 `ShopAfterSaleNode`（`{ code, title, text, createdAt }`），方案 §6.5 写的 `ShopAfterSaleStep` 不在 §8.2，已登记台账。
- 只有 `steps` 为空才按 `status` 推导节点；不支持自定义节点图标、任意分支与横向时间线。
- 协商记录取 `detail.steps` 倒序，没有独立协商表；「查看全部 / 收起」只在本组件内展开，不跳页、不拉接口。
- 举证只发 `preview { images, index }`，不调 `uni.previewImage`；单号、电话、运单号只发 `copy { text, field }`，不写剪贴板。
- 动作只按 `status` 推导（`pending` → 撤销；`pending` / `approved` → 修改；联系客服恒在），不判断售后期限与 `reasonCode`。
- 不请求接口、不持久化、不弹轻提示。
