# R01 · 待出行搜索拒绝订单中带撇号的姓氏

## 测试方法与设计依据

白盒条件测试。待出行搜索的前端表单在发出搜索请求前校验关键字，后端也校验同类字符。以同一订单中保存的乘客 `Maya O'Neil` 为例，比较字母子串 `Neil` 和完整姓氏子串 `O'Neil`，固定出发日期和目标订单。前端的字符检查将第二个关键字拦在提交分支之外。[前端订单筛选代码](../../../frontend/js/pages-personal.js#L260) · [后端 _orders](../../../backend/app.py#L815)

## 需求依据与新增覆盖

**REQ-5.4.3** 要求待出行搜索支持按乘客姓名进行模糊匹配，并与日期条件取交集。**REQ-7.2** 提供创建常用乘客身份的入口。该姓名可保存，也出现在已付款的订单里。两种查询词都是这个乘客姓名中的连续片段。[课程需求](../../../requirements/requirements.yaml#L2255)

基线覆盖日期匹配、范围排除、无关关键词和 `***` 校验。组长 PR #1 的 03 验证历史订单把不同字段错误拼接成一个命中。本用例验证一个已保存姓名字段内的真实姓氏在待出行中被误拒绝。[基线 REQ-5.4.3](../../baseline/REQ-5.4.3.spec.ts) · [组长 PR #1](https://github.com/code-philia/CS3604-software-testing/pull/1)

## 前置条件与复现步骤

1. 按[环境说明](roxy-test-summary.md#手工复现环境)启动干净实例。用本地种子账号 `orders_upcoming_user` 和密码 `Password123!` 登录。
2. 进入 **My 12306 → Information management → My Passengers → Add new passengers**。新增乘客 `Maya O'Neil`，国籍 China，护照号 `R20267601`，有效期 `2027-12-31`，出生日期 `2000-01-15`，性别 Female，类型 Adult，邮箱 `passenger@example.com`，手机号 `13800000040`。
3. 回到首页，搜索 Shanghai 至 Beijing、`2026-07-22`。在 G1001 点 **Book**，为该乘客选 **Business-class seat**，依次点击 **Place order → Confirm → Pay**。
4. 进入 **My 12306 → Order center → Ticket orders → Upcoming trips**。选 **Search by departure date**，开始和结束日期都填 `2026-07-22`。在订单关键词框中填 `Neil` 并点击 **Search**，确认 G1001 和乘客姓名出现。
5. 保持日期不变，先搜索 `Z9999` 并确认列表为空。将关键词替换为 `O'Neil`，再次点击 **Search**。

## 预期与实际

- **预期**　`O'Neil` 命中乘客姓名，显示这笔 G1001 订单。参考判定来自 REQ-5.4.3 的姓名子串匹配和日期交集。
- **实际**　显示 `Please enter a valid search condition.`，列表仍保留上一次搜索的空结果。同一日期输入 `Neil` 可以找到该订单。

[失败截图](assets/roxy-01-apostrophe.png) · [自动化运行命令](roxy-test-summary.md#自动化复现)
