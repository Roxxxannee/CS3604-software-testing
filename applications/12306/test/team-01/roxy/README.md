# 12306 Team 01 独立测试提交

组员为 Jessica939（组长）和 Roxxxannee（本提交）。本目录是 Team 01 的独立补充，组长的用例见[课程 PR #1](https://github.com/code-philia/CS3604-software-testing/pull/1)。

| 用例 | 测试方法 | 观察到的差异 |
| --- | --- | --- |
| [R01 · 查询带撇号的乘客姓氏](roxy-01-apostrophe-in-passenger-name.md) | 白盒条件测试 | 用订单中已保存的姓氏搜索时，页面误报无效搜索条件 |
| [R02 · 搜索结果中的退票预览](roxy-02-refund-preview-after-search.md) | 白盒状态测试 | 搜索得到的新订单可以打开退票弹窗，但车次、出发日和金额为空 |
| [R03 · 再次点击同一指南问题](roxy-03-repeat-guide-question-link.md) | 黑盒状态转换测试 | 首次进入会定位问题，滚动离开后点击同一链接没有重新定位 |

## 手工复现环境

测试目标为课程实现 `cfacdb1322043bbd3b34b90ac74ad65fef9595c7`。用 Python 3.8+（带 SQLite）启动 12306，打开终端打印的地址。R01 和 R02 的数据由应用界面创建，建议使用一份独立的应用副本，启动前其中没有 `.data/app.sqlite3`。首次加载页面后，课程时钟从 2026 年 7 月 21 日 00:00（北京时间）开始推进。R01、R02 使用不同的种子账号和护照号，同一份干净副本可依次执行这两个用例。重新执行整套时使用另一份干净副本。

在独立副本的 `applications/12306` 目录启动应用，以下命令将复现端口设为 4317。在 Windows 使用 `py -3 start.py --port 4317`，在 Linux/macOS 使用 `python3 start.py --port 4317`。

## 自动化复现

应用运行后，在包含本测试目录的仓库根目录运行以下命令。Windows PowerShell 中的 `npm` 可替换为 `npm.cmd`。安装仅用于运行测试。

```sh
npm install --prefix applications/12306 --no-save --package-lock=false @playwright/test@1.58.2
node applications/12306/node_modules/@playwright/test/cli.js install chromium
node applications/12306/node_modules/@playwright/test/cli.js test --config applications/12306/test/team-01/roxy/playwright.config.cjs
```

默认访问 `http://127.0.0.1:4317`。使用其他端口时，将 `ROXY_BASE_URL` 设为启动器打印的地址。也可将 `ROXY_BROWSER_CHANNEL` 设为 `msedge` 使用本机已安装的 Microsoft Edge。

[自动化脚本](roxy.spec.ts)复用课程基线的界面操作辅助函数，并断言需求规定的结果。当前实现会在三项核心断言上失败。Playwright 在本用例目录内被 Git 忽略的 `test-results/` 中保存失败截图。
