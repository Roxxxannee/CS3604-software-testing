# Team 01 · 12306 补充用例交接

交接人 Roxxxannee，组长 Jessica939。两份用例、截图和自动化复现放在 `test/team-01/roxy-followup/`。请把下面两项合入团队的 `test/team-01/README.md`。

## 建议加入团队 README

```markdown
- [黑盒 · 常用乘客接受不存在的闰日生日](roxy-followup/black-box-01.md) — REQ-7.2
- [白盒 · 较慢的旧查询覆盖新车次结果](roxy-followup/white-box-01.md) — REQ-3.2、REQ-3.4.1
```

组长 PR 的团队 README 已登记上一份独立提交中的 R02 和 R03。R01 与 Team 05 用例 05 同属合法姓名被同一关键字字符校验误拒绝，建议汇总时只计一次。[组长提交 #1](https://github.com/code-philia/CS3604-software-testing/pull/1) · [上一份提交 #6](https://github.com/code-philia/CS3604-software-testing/pull/6) · [Team 05 提交 #2](https://github.com/code-philia/CS3604-software-testing/pull/2)

## 查重记录

先列出课程仓库所有状态的 PR，再按 `applications/12306/` 的实际变更路径筛选。对每份 12306 提交比较需求、输入、操作、断言和已知原因。开始探索时的 12306 提交为 [#1](https://github.com/code-philia/CS3604-software-testing/pull/1)、[#2](https://github.com/code-philia/CS3604-software-testing/pull/2)、[#6](https://github.com/code-philia/CS3604-software-testing/pull/6) 和 [#7](https://github.com/code-philia/CS3604-software-testing/pull/7)。

已划去两个重叠候选。Team 05 的 #2 已覆盖最后一席锁定后旧订票页仍打开确认框。Team 01 的 #7 已覆盖未支付订单列表丢失具体车站。

提交前复查时再次读取了 #1 的最新改动。其 12306 变更更新了团队 README 中的独立提交链接，本次新增场景在已提交的 12306 用例中均未发现重叠。

## 运行与证据

在干净的应用副本中，从 `applications/12306` 启动课程实现 `cfacdb1322043bbd3b34b90ac74ad65fef9595c7`。Windows 使用 `py -3 start.py --port 4350`，Linux/macOS 使用 `python3 start.py --port 4350`。环境需要 Python 3.8+ 和 SQLite。每轮使用新的应用副本，使其从空数据库启动。

在含测试材料的仓库根目录安装 Playwright 并运行。PowerShell 可以将 `npm` 换成 `npm.cmd`。

```sh
npm install --prefix applications/12306 --no-save --package-lock=false @playwright/test@1.58.2
node applications/12306/node_modules/@playwright/test/cli.js install chromium
node applications/12306/node_modules/@playwright/test/cli.js test --config applications/12306/test/team-01/roxy-followup/playwright.config.cjs
```

默认端口为 4350，也可用 `ROXY_BASE_URL` 指定实际地址。要单跑一项，可在测试命令末尾加 `--grep BB-01` 或 `--grep WB-01`。本次使用 Playwright 1.58.2 和 Microsoft Edge，在两份独立数据库上验证。两轮均观察到无效生日生成 1 条记录，以及地址仍为 22 日、界面显示 21 日、G2002 出现 0 行。断言以需求为预期，因此当前实现应在两项新增测试上返回失败。

[黑盒用例](black-box-01.md) · [白盒用例](white-box-01.md) · [自动化脚本](reproduce.spec.ts)
