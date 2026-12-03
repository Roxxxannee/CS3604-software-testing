# WB-02 · 只有账户本人时全选框仍显示选中

## 方法与需求

白盒分支测试。**REQ-7.4** 中的 All 对应可删除乘客的选择状态，账户本人受保护。**REQ-7.5.1** 允许用护照号把列表筛选为指定身份。用完全相同的全选操作比较一条可选乘客和零条可选乘客。前端的 `updateAllState` 会检查可选列表是否为空，但表头全选事件只遍历 `visibleBoxes()`，零条结果时不重算表头状态。[REQ-7.4](../../../requirements/requirements.yaml#L3278) · [REQ-7.5.1](../../../requirements/requirements.yaml#L3318) · [全选事件](../../../frontend/js/pages-info.js#L284)

## 与已有用例的区别

基线 REQ-7.4 在存在两名可选乘客时确认批量删除，同时检查账户本人保留。组长和 Team 05 的常用乘客用例检查新增时的证件或姓名校验。本用例检查筛选后零个可选目标时，表头选择状态与点击批量删除后的反馈是否一致。[基线 REQ-7.4](../../baseline/REQ-7.4.spec.ts) · [组长 PR](https://github.com/code-philia/CS3604-software-testing/pull/1)

## 前置条件与步骤

1. 按[运行说明](https://github.com/Roxxxannee/CS3604-software-testing/blob/team-01-roxy-tests/applications/12306/test/team-01/roxy/roxy-test-summary.md#手工复现环境)启动干净实例。用本地账号 `passenger_manager_user` 和密码 `Password123!` 登录，打开 **My 12306 → Information management → My Passengers**。
2. 使用 **Add new passengers** 新增 `Side Batch Control`。护照号填 `R26080331`，国籍 China，有效期 `2028-12-31`，出生日期 `1999-02-20`，性别 Male，类型 Adult，邮箱 `added.passenger@example.com`，手机号 `13800000043`。
3. 搜索 `R26080331`，点击表头 **All**，确认该行的复选框被选中。
4. 搜索账户本人护照 `P20260039`，确认只有本人一行且没有行复选框。
5. 点击表头 **All**，观察勾选状态。再点击 **Batch deletion** 观察系统反馈。

## 预期与实际

- **预期**　当前列表没有可删除记录，全选控件不应显示已有选择。
- **实际**　表头显示 All 已勾选。点击 **Batch deletion** 后出现 `Please select at least one passenger.`。对照场景中，普通乘客的复选框确实被 All 选中。

[失败截图](assets/wb-02-empty-selection.png) · [自动化复现](reproduce.spec.ts)
