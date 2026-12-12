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
