# 配色审查

运行 `node scripts/review-palette.mjs --inventory-only` 在 `output/palette-inventory` 生成颜色对照表和原版源码引用清单。默认使用相邻的 `reference/deepseek-harness` 源码及与测试 App 一致的原版提交。可以用 `--upstream`、`--ref`、`--out` 指定源码、提交和输出目录。

完整截图审查运行 `node scripts/review-palette.mjs`。macOS 下默认复用仓库的 **DSH Liquid Glass - Smooth Switch.app** 测试包，也可以用 `--pilot` 指定同版本的隔离测试包。Playwright 可从项目依赖解析，或通过 `PLAYWRIGHT_MODULE` 指向本机的 `playwright-core` 安装目录。脚本复制到临时目录，以独立 Profile 和本地测试模型启动，保留原有应用和会话。两张图使用同一界面和数据，主题图只叠加当前分支的颜色变量和设置配色 CSS。壁纸、装饰、Liquid Glass 及第三方插件不纳入这一轮。

打开 `output/palette-review/index.html` 看并排截图和色块表。`palette.csv` 可排序，`review.json` 给出源码位置、颜色及同场景 PNG 文件名。要审查某项差异，可以把 JSON 中同一场景、同一模式的两张图一起交给视觉模型，要求指出具体控件、颜色层级和交互状态的差异，再用 CSS 变量和源码定位复核。源码引用数包含静态可找到的转接，截图覆盖以脚本中的代表场景为准。
