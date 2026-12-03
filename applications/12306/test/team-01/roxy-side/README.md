# 12306 Team 01 补充用例

Team 01 组长为 Jessica939（杨佳源），本批测试由 Roxxxannee 整理。下列条目可并入组长维护的团队索引。

| 用例 | 方法 | 需求 | 实测差异 |
| --- | --- | --- | --- |
| [BB-01 · 键盘切换发车时间排序](black-box-01-keyboard-sort.md) | 黑盒状态转换 | REQ-3.5.1 | 首次 Enter 完成升序但丢失焦点，第二次 Enter 后仍是升序 |
| [WB-01 · 香港区号手机号格式校验](white-box-01-mobile-region.md) | 白盒条件测试 | REQ-6.6 | 选择 +852 后仍按 +86 格式校验，拒绝格式正确的八位样例 |
| [WB-02 · 仅有受保护的账户本人时仍可全选](white-box-02-empty-batch-selection.md) | 白盒分支测试 | REQ-7.4、REQ-7.5.1 | 没有可选乘客时 All 仍显示选中，批量删除随即提示未选择 |

## 查重与判定依据

按 12306 文件路径检查 PR #1、#2、#6、#7 的用例和对应基线，再按输入条件、操作路径和预期断言去重。提交前再次核对新增的 PR #12，其中的无效出生日期和迟到的旧查询响应均与本批用例不同。预期取自课程需求及各用例说明中的对照。[#1](https://github.com/code-philia/CS3604-software-testing/pull/1) · [#2](https://github.com/code-philia/CS3604-software-testing/pull/2) · [#6](https://github.com/code-philia/CS3604-software-testing/pull/6) · [#7](https://github.com/code-philia/CS3604-software-testing/pull/7) · [#12](https://github.com/code-philia/CS3604-software-testing/pull/12)

## 运行

被测实现为 `cfacdb1322043bbd3b34b90ac74ad65fef9595c7`。在干净的 12306 应用副本中，以 Python 3.8+（含 SQLite）启动 `python3 start.py --port 4373`。Windows 可运行 `py -3 start.py --port 4373`。新一轮复验应使用另一份干净数据，尤其是旅客手机号和常用乘客。

保持应用运行，在测试仓库根目录执行。Windows PowerShell 中可用 `npm.cmd`。

```sh
npm install --prefix applications/12306 --no-save --package-lock=false @playwright/test@1.58.2
node applications/12306/node_modules/@playwright/test/cli.js install chromium
node applications/12306/node_modules/@playwright/test/cli.js test --config applications/12306/test/team-01/roxy-side/playwright.config.cjs
```

如需使用其他端口，将 `TEAM01_BASE_URL` 设为启动器打印的地址。如已有 Microsoft Edge，可把 `TEAM01_BROWSER_CHANNEL` 设为 `msedge` 并直接用该浏览器运行。

[自动化脚本](reproduce.spec.ts)断言的是预期行为。使用 Playwright 1.58.2 和 Microsoft Edge 在两份干净 SQLite 数据库上运行，两轮均在三个用例的缺陷断言处失败。失败截图保存在 `test-results/`，各文档也附有复现实例的截图。
