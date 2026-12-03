# R03 · 滚动离开后再次点击同一指南问题，页面未重新定位

## 测试方法与设计依据

黑盒状态转换测试。从首页首次点击问题链接，确认浏览器定位到对应标题。保持当前指南页面，滚回顶部，再点击同一个链接。选择 Ticketing 的第四个问题，使标题在页面顶部时位于 1100 × 600 的桌面视口之外。

## 需求依据与新增覆盖

**REQ-9.2.3** 规定下拉菜单内的问题链接定位到相应分类和问题，并将标题滚入视口。该契约适用于分类内的四个问题链接。第一次点击相同链接得到的定位结果也可作为此次测试的对照。[课程需求](../../../requirements/requirements.yaml#L4428) · [课程指南参考图](../../../requirements/reference/travel-guide.png)

基线 REQ-9.2.3 从首页进入 Ticketing 的第一个问题并检查标题在视口中。这里使用第四个链接，覆盖已处于该问题页面时再次点击同一链接的路径。组长 PR #1 未涉及出行指南。[基线 REQ-9.2.3](../../baseline/REQ-9.2.3.spec.ts) · [组长 PR #1](https://github.com/code-philia/CS3604-software-testing/pull/1)

## 前置条件与复现步骤

1. 启动本地 12306。用 100% 缩放和 1100 × 600 的浏览器视口打开首页。该用例无需登录。
2. 悬停导航栏的 **Travel guide**，在 **Ticketing** 内点击 **Where can I buy the ticket?**。确认在指南页且该标题已经进入视口。
3. 保持当前页面，用滚动条或 `Ctrl+Home` 返回顶部，确认问题标题已离开视口。
4. 再次从导航栏打开 **Travel guide → Ticketing**，点击同一个 **Where can I buy the ticket?** 链接。

## 预期与实际

- **预期**　Ticketing 仍为选中分类，浏览器再次把问题标题滚入视口。
- **实际**　Ticketing 仍为选中分类，但第二次点击没有重新定位。标题仍在视口下方。自动化初次复现中，标题上沿约为 699 px，视口高 600 px。

[失败截图](assets/roxy-03-guide-anchor.png) · [自动化运行命令](roxy-test-summary.md#自动化复现)
