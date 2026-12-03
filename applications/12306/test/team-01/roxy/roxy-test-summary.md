# Team 01 · 12306 个人测试成果汇总

组长为杨佳源（Jessica939）。本文测试与整理为 Roxxxannee。同组另有 qry-Sylvia 提交独立用例，本表统计 Roxxxannee 的提交。[Team 01 组长维护的索引](https://github.com/Jessica939/CS3604-software-testing/blob/e50105f410b9d3c1e6b339d9f359547bdd854bf7/applications/12306/test/team-01/README.md)

三个 PR 共 **8 项已验证用例，黑盒 3 项，白盒 5 项**。个人提交内部每个场景只列一次。其中 R01 与 Team 05 的用例 05 触发同一姓名关键词字符校验，保留实测记录并标注重叠。按该跨组重叠项去重后，供团队汇总的独立候选为 **7 项，黑盒 3 项，白盒 4 项**。[Team 05 用例 05](https://github.com/YAH0723/CS3604-software-testing/blob/3ec618665b47f11993c31c673af76bb3c34e1d03/applications/12306/test/team-05/case-05.md)

## 用例一览

| 用例 | 分类 | 需求 ID | 已验证的缺陷 | 测试文档 | PR |
| --- | --- | --- | --- | --- | --- |
| R01 | 白盒 · 条件 | REQ-5.4.3；REQ-7.2 用于数据准备 | 待出行订单已保存乘客 `Maya O'Neil`。搜 `Neil` 能找到，搜 `O'Neil` 提示无效搜索条件。与 Team 05 用例 05 同机制。 | [姓名关键词](https://github.com/Roxxxannee/CS3604-software-testing/blob/team-01-roxy-tests/applications/12306/test/team-01/roxy/roxy-01-apostrophe-in-passenger-name.md) | [#6](https://github.com/code-philia/CS3604-software-testing/pull/6) |
| R02 | 白盒 · 状态 | REQ-5.4.3、REQ-5.5 | 在另一个标签页付款后，原标签页通过搜索能找到订单，但退票弹窗中的车次、出发日和金额为空。 | [退票预览](https://github.com/Roxxxannee/CS3604-software-testing/blob/team-01-roxy-tests/applications/12306/test/team-01/roxy/roxy-02-refund-preview-after-search.md) | [#6](https://github.com/code-philia/CS3604-software-testing/pull/6) |
| R03 | 黑盒 · 状态转换 | REQ-9.2.3 | 首次点击指南问题会滚到标题。滚动离开后再次点击同一链接，标题仍在视口外。 | [指南定位](https://github.com/Roxxxannee/CS3604-software-testing/blob/team-01-roxy-tests/applications/12306/test/team-01/roxy/roxy-03-repeat-guide-question-link.md) | [#6](https://github.com/code-philia/CS3604-software-testing/pull/6) |
| BB-01 | 黑盒 · 等价类 | REQ-7.2 | 新增常用乘客时接受不存在的生日 `2001-02-29`，刷新后错误记录依然存在。真实闰日 `2000-02-29` 的对照也能保存。 | [无效出生日期](https://github.com/Roxxxannee/CS3604-software-testing/blob/ad27575e26bb34792ad2826a30b49b33ab48536c/applications/12306/test/team-01/roxy-followup/black-box-01.md) | [#12](https://github.com/code-philia/CS3604-software-testing/pull/12) |
| WB-01 | 白盒 · 异步路径 | REQ-3.2、REQ-3.4.1 | 7 月 22 日结果已显示后，迟到的 21 日响应把界面日期改回 21 日并移除 G2002，地址仍指向 22 日。 | [旧查询覆盖新结果](https://github.com/Roxxxannee/CS3604-software-testing/blob/ad27575e26bb34792ad2826a30b49b33ab48536c/applications/12306/test/team-01/roxy-followup/white-box-01.md) | [#12](https://github.com/code-philia/CS3604-software-testing/pull/12) |
| BB-01 | 黑盒 · 状态转换 | REQ-3.5.1 | 首次按 Enter 完成发车时间升序排序，但按钮失焦，第二次按 Enter 仍是升序。鼠标连续点击两次能得到降序。 | [键盘切换排序](https://github.com/Roxxxannee/CS3604-software-testing/blob/team-01-roxy-side-tests/applications/12306/test/team-01/roxy-side/black-box-01-keyboard-sort.md) | [#14](https://github.com/code-philia/CS3604-software-testing/pull/14) |
| WB-01 | 白盒 · 条件 | REQ-6.6 | 手机号表单选择 `(+852)` 后仍按 `(+86)` 规则校验，八位样例 `55551234` 被误拒绝，旧号码未更新。 | [手机区号校验](https://github.com/Roxxxannee/CS3604-software-testing/blob/team-01-roxy-side-tests/applications/12306/test/team-01/roxy-side/white-box-01-mobile-region.md) | [#14](https://github.com/code-philia/CS3604-software-testing/pull/14) |
| WB-02 | 白盒 · 分支 | REQ-7.4、REQ-7.5.1 | 筛选结果只有受保护的账户本人时，表头 All 仍可显示为选中，批量删除却提示未选择乘客。 | [空可选集合的全选状态](https://github.com/Roxxxannee/CS3604-software-testing/blob/team-01-roxy-side-tests/applications/12306/test/team-01/roxy-side/white-box-02-empty-batch-selection.md) | [#14](https://github.com/code-philia/CS3604-software-testing/pull/14) |

## 手工复现环境

被测对象为课程仓库的 12306 实现 `cfacdb1322043bbd3b34b90ac74ad65fef9595c7`。应用需要 Python 3.8+ 和 SQLite，自动化需要 Node.js 和 npm，可使用课程推荐的 Node.js 24.x。每套测试每轮使用一份独立的 `applications/12306` 副本，启动前确认其中没有 `.data/app.sqlite3`。课程内置时钟从 2026 年 7 月 21 日 00:00（北京时间）开始推进。[课程仓库说明](https://github.com/code-philia/CS3604-software-testing/blob/cfacdb1322043bbd3b34b90ac74ad65fef9595c7/README_cn.md)

启动时进入独立副本的 `applications/12306`。Windows 运行 `py -3 start.py --port <端口>`，Linux/macOS 运行 `python3 start.py --port <端口>`。用浏览器打开启动器显示的本地地址，按各用例文档准备账号、订单或常用乘客。各文档包含步骤、对照、预期、实测和截图。

| PR | 在个人 Fork 中签出的分支 | 默认端口 | 替换本地地址的变量 | 使用本机 Edge 的变量 |
| --- | --- | --- | --- | --- |
| [#6](https://github.com/code-philia/CS3604-software-testing/pull/6) | `team-01-roxy-tests` | 4317 | `ROXY_BASE_URL` | `ROXY_BROWSER_CHANNEL=msedge` |
| [#12](https://github.com/code-philia/CS3604-software-testing/pull/12) | `team-01-roxy-followup` | 4350 | `ROXY_BASE_URL` | `ROXY_BROWSER_CHANNEL=msedge` |
| [#14](https://github.com/code-philia/CS3604-software-testing/pull/14) | `team-01-roxy-side-tests` | 4373 | `TEAM01_BASE_URL` | `TEAM01_BROWSER_CHANNEL=msedge` |

## 自动化复现

保持应用运行，在拥有对应测试文件的分支根目录安装 Playwright。PowerShell 可将 `npm` 替换为 `npm.cmd`。安装 Chromium 后，从下列三个测试命令中选择与当前分支对应的一条。

```sh
npm install --prefix applications/12306 --no-save --package-lock=false @playwright/test@1.58.2
node applications/12306/node_modules/@playwright/test/cli.js install chromium

# PR #6
node applications/12306/node_modules/@playwright/test/cli.js test --config applications/12306/test/team-01/roxy/playwright.config.cjs

# PR #12
node applications/12306/node_modules/@playwright/test/cli.js test --config applications/12306/test/team-01/roxy-followup/playwright.config.cjs

# PR #14
node applications/12306/node_modules/@playwright/test/cli.js test --config applications/12306/test/team-01/roxy-side/playwright.config.cjs
```

可在测试命令末尾加 `--grep` 和对应标识单跑一项。#12 的旧查询用例用 Playwright 控制真实响应的到达顺序。三个套件的断言表达预期行为，因此原课程实现会在揭露缺陷的断言处失败。已保留各 PR 随附的证据截图，复跑时也会在相应的 `test-results/` 中生成失败截图。[#6 脚本](https://github.com/Roxxxannee/CS3604-software-testing/blob/team-01-roxy-tests/applications/12306/test/team-01/roxy/roxy.spec.ts) · [#12 脚本](https://github.com/Roxxxannee/CS3604-software-testing/blob/ad27575e26bb34792ad2826a30b49b33ab48536c/applications/12306/test/team-01/roxy-followup/reproduce.spec.ts) · [#14 脚本](https://github.com/Roxxxannee/CS3604-software-testing/blob/team-01-roxy-side-tests/applications/12306/test/team-01/roxy-side/reproduce.spec.ts)
