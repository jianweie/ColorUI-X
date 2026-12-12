# 退货物流填写 限制

- 发货日期只提供最近 7 天（单列 `cu-picker`），不能手工输入更早日期，也不做时区换算。
- `value` 同时读 `carrierCode` 与字典的 `carrier.code` 两种形态；方案写 `carrierCode`、B11 字典是 `carrier` 对象，已登记台账。
- 上传与删除受控：组件只发 `upload` / `delete-image`，不自行改 `images`，也不内置上传；宿主上传后必须回填 `images`。
- 运单号只做「≥6 位、字母数字与 `-`」的本地校验，不校验承运商规则、不查物流轨迹。
- 提交只 emit，不请求接口；`submitting=true` 时按钮禁用，重复提交由宿主用幂等键处理。
- 不写剪贴板、不弹轻提示、不持久化。
