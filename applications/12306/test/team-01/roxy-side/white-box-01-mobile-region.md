# WB-01 · 香港区号仍使用内地手机号格式规则

## 方法与需求

白盒条件测试。**REQ-6.6** 声明手机号修改表单包含默认 `(+86)` 的 Region code、手机号格式校验和成功更新反馈。页面还提供 `(+852)` 选项，并把选择传给后端。`_update_mobile` 在格式校验分支没有读取该字段，所有区号一律用 `^1\d{10}$` 检查。用 `(+86)` 十一位号码作为对照，以 `(+852)` 八位输入覆盖非默认区号。样例 `55551234` 来自香港通讯事务管理局编号计划的预留流动号码段，用于本地格式测试。课程流程无需短信。[课程需求](../../../requirements/requirements.yaml#L3030) · [前端提交区号](../../../frontend/js/pages-info.js#L224) · [后端校验](../../../backend/app.py#L972) · [香港编号计划](https://www.ofca.gov.hk/filemanager/ofca/en/content_311/no_plan.pdf#page=27)

## 与已有用例的区别

基线在默认 `(+86)` 下覆盖缺值、错误密码和三位乱码号码。Team 05 的常用乘客用例检查电子邮件域名。本用例使用正确的测试账号密码，比较明确选中的两个区号对合法号码格式的影响。[基线 REQ-6.6](../../baseline/REQ-6.6.spec.ts) · [Team 05 PR](https://github.com/code-philia/CS3604-software-testing/pull/2)

## 前置条件与步骤

1. 按[运行说明](https://github.com/Roxxxannee/CS3604-software-testing/blob/team-01-roxy-tests/applications/12306/test/team-01/roxy/roxy-test-summary.md#手工复现环境)启动干净实例。用本地种子账号 `profile_mobile_update_user` 和密码 `Password123!` 登录。
2. 进入 **My 12306 → Personal → Verify mobile number**。保持 Region code 为 `(+86)`，输入 `13800000031` 和正确密码，点击 **Determine**。确认成功且旧号码栏变为 `(+86) 138****0031`。
3. 更改 Region code 为 `(+852)`，输入八位号码 `55551234` 和同一密码，点击 **Determine**，等待反馈。
4. 记录反馈和旧号码栏。若页面允许保存，刷新页面检查显示的区号。

## 预期与实际

- **预期**　按所选香港区号校验，八位号码通过格式检查。成功后使用 `(+852)` 显示已保存号码。
- **实际**　本地请求以 HTTP 400 返回 `Invalid mobile number format.`，页面保留 `(+86) 138****0031`。默认区号的正向对照保存成功。

[失败截图](assets/wb-01-mobile-region.png) · [自动化复现](reproduce.spec.ts)
