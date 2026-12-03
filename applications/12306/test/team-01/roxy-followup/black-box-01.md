# 黑盒 01 · 常用乘客可以保存不存在的闰日生日

## 测试方法与设计依据

黑盒等价类测试。用实际存在的 `2000-02-29` 和不存在的 `2001-02-29` 比较两个输入类别。两者均符合界面提示的 `YYYY-MM-DD` 形式。两次填写的其他数据相同，姓名和护照号分别使用未占用的值，避免重复身份影响判定。

## 需求依据与新增覆盖

**REQ-7.2** 将 `Date of birth` 作为常用乘客身份字段，要求有效资料才添加持久记录，拒绝时保留表单。2001 年 2 月没有第 29 天，无法作为实际出生日期。[需求](../../../requirements/requirements.yaml#L3132) · [课程界面参考图](../../../requirements/reference/add-passenger.png)

基线覆盖有效资料、空表单、重复护照和无效邮箱。已提交的 7 月 32 日场景测试首页车票查询，注册场景检查日期选择器是否存在。此用例在常用乘客身份表单提交一个不存在的生日，检查刷新后是否生成记录。[基线 REQ-7.2](../../baseline/REQ-7.2.spec.ts) · [PR #1](https://github.com/code-philia/CS3604-software-testing/pull/1) · [PR #2](https://github.com/code-philia/CS3604-software-testing/pull/2) · [PR #7](https://github.com/code-philia/CS3604-software-testing/pull/7)

## 前置条件与复现步骤

1. 启动一份干净的课程 12306 实例，用种子账号 `passenger_manager_user` 和密码 `Password123!` 登录。[环境和运行命令](handoff.md#运行与证据)
2. 进入 **My 12306 → Information management → My Passengers → Add new passengers**。
3. 新增对照乘客 `Leap Day Control`，护照 `R26080101`，生日 `2000-02-29`。其他字段使用国籍 China、护照有效期 `2028-12-31`、性别 Male、邮箱 `added.passenger@example.com`、手机号 `13800000043` 和类型 Adult。点击 **Determine**，确认该乘客进入列表。
4. 再打开 **Add new passengers**，姓名填 `Invalid Leap Day`，护照填 `R26080102`，生日填 `2001-02-29`，其余字段沿用上一步。点击 **Determine**，观察弹窗和列表，然后刷新。

## 预期与实际

- **预期**　有效的闰日生日可以保存。无效生日应被拒绝，弹窗保持打开，刷新后不出现护照 `R26080102` 的记录。需求未规定这个日期错误的提示文案。
- **实际**　有效对照通过。无效生日提交后弹窗关闭，刷新后仍能找到一条 `Invalid Leap Day / R26080102` 的记录。两份干净实例结果一致。

[失败截图](assets/black-box-01.png) · [自动化脚本](reproduce.spec.ts)
