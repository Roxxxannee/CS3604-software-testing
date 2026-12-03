# BB-01 · 键盘激活后失去排序按钮焦点

## 方法与需求

黑盒状态转换测试。**REQ-3.5.1** 规定每次激活发车时间排序按钮切换排序方向，第一次升序，第二次降序。使用同一页面上的鼠标输入作为对照，再用键盘激活同一按钮两次。[课程需求](../../../requirements/requirements.yaml#L1166)

## 与已有用例的区别

基线用鼠标分别点击按钮，能在每次重绘后定位新的按钮。这里覆盖只用键盘、两次激活之间没有重新按 Tab 的路径。组长和 Team 05 的日期、站点及余票用例验证的是不同交互，本用例保持日期和车次集合不变。[基线 REQ-3.5.1](../../baseline/REQ-3.5.1.spec.ts)

## 前置条件与步骤

1. 按[运行说明](https://github.com/Roxxxannee/CS3604-software-testing/blob/team-01-roxy-tests/applications/12306/test/team-01/roxy/roxy-test-summary.md#手工复现环境)启动课程 12306，无需登录。
2. 搜索 Shanghai 至 Beijing，出发日期选 `2026-07-21`。确认有 K1003、G1001、G1002，发车时间分别为 `00:30`、`08:00`、`13:00`。
3. 用鼠标连续点击两次 **Departure Time**。第一次得到升序，第二次得到降序。
4. 刷新结果页，用 Tab 将焦点移到 **Departure Time**。只按 Enter 一次，确认列表为 `K1003 → G1001 → G1002`。
5. 不移动焦点，按第二次 Enter，读取列表顺序。

## 预期与实际

- **预期**　第二次按 Enter 得到 `G1002 → G1001 → K1003`，与鼠标第二次激活一致。
- **实际**　第一次排序后焦点落到页面主体（`BODY`）。第二次按 Enter 后仍为 `K1003 → G1001 → G1002`。

[失败截图](assets/bb-01-keyboard-sort.png) · [自动化复现](reproduce.spec.ts)
