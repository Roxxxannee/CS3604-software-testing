# R02 · 搜索刷新待出行订单后，退票预览缺少订单信息

## 测试方法与设计依据

白盒状态测试。订单页初次加载时初始化 `App._ordersCache`，搜索完成后用新订单重绘列表。退票弹窗仍按订单 ID 在初次加载的缓存中查找。让标签页 A 在订单创建前加载待出行，随后在同一浏览器的标签页 B 创建订单，可以覆盖列表有该订单而缓存无该订单的分支。[订单页加载](../../../frontend/js/pages-personal.js#L155) · [退票弹窗](../../../frontend/js/pages-personal.js#L216) · [搜索结果重绘](../../../frontend/js/pages-personal.js#L260)

## 需求依据与新增覆盖

**REQ-5.4.3** 规定用出发日期和关键词搜索待出行订单。**REQ-5.5** 规定合资格订单的 `Refund information` 需标识 G2002 并显示退票金额。标签页 B 的直接入口也显示同一笔订单的日期和金额，可作为对照。[课程需求](../../../requirements/requirements.yaml#L2350)

基线 REQ-5.5 在付款后才打开待出行列表。组长 PR #1 的 05 检查退款成功后列表中的状态。本用例检查另一标签页新建的订单经搜索出现后，确认退款之前弹窗是否显示正确资料。[基线 REQ-5.5](../../baseline/REQ-5.5.spec.ts) · [组长 PR #1](https://github.com/code-philia/CS3604-software-testing/pull/1)

## 前置条件与复现步骤

1. 按[环境说明](roxy-test-summary.md#手工复现环境)启动干净实例。用本地种子账号 `orders_refund_user` 和密码 `Password123!` 登录。
2. 在标签页 A 进入 **My 12306 → Order center → Ticket orders → Upcoming trips**，确认显示没有订单，保持页面打开。
3. 在同一浏览器配置文件中新建标签页 B，打开同一个应用首页。进入 **My Passengers → Add new passengers**。新增 `Roxy Refund`，国籍 China，护照号 `R20267602`，有效期 `2027-12-31`，出生日期 `2000-01-15`，性别 Female，类型 Adult，邮箱 `passenger@example.com`，手机号 `13800000040`。
4. 在 B 搜索 Shanghai 至 Beijing、`2026-07-22`，给该乘客订 G2002 的 **Business-class seat**，依次点击 **Place order → Confirm → Pay**。付款后可在 B 新进入待出行，点该行 **Refund**，确认预览有 G2002、出发日和 `￥1870.00`。该操作停在预览。
5. 回到 A，保持原页面。选 **Search by departure date**，开始和结束日期填 `2026-07-22`，关键词填 `G2002`，点击 **Search**。
6. 确认列表出现 G2002 和 `￥1870.00`，点击该行 **Refund**，查看弹窗。

## 预期与实际

- **预期**　弹窗标识 G2002、出发日 `2026-07-22` 和退票金额 `￥1870.00`，与 B 中同一订单的预览一致。
- **实际**　搜索确实找到了该订单，但弹窗正文只剩路线箭头、`Departure date:` 和 `Refund amount:`。车次、日期和金额均为空。

[失败截图](assets/roxy-02-refund-preview.png) · [自动化运行命令](roxy-test-summary.md#自动化复现)
