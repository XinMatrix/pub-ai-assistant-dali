# 接力秘书｜“已通知”就算交付了吗？

鑫创矩阵 · 码力全开 AI 加速营大理站 · AI × 协作 · SophTeam 未来协作实验室 · 方向一

> 周五前把接口清单发给周先生。有人回了一句“已通知周先生交付时间”。你会把任务勾掉吗？

**[下载单文件演示](https://github.com/XinMatrix/pub-ai-assistant-dali/raw/refs/heads/main/handoff.html)**　·　[63 秒讲解视频](media/demo.mp4)　·　[设计与技术说明](HANDOFF.md)　·　[Sophteam 实测](SOPHTEAM.md)

保存 `handoff.html` 后双击，用浏览器打开即可。无需安装、联网、注册或填写密钥。也可 [下载仓库 ZIP](https://github.com/XinMatrix/pub-ai-assistant-dali/archive/refs/heads/main.zip) 后解压，打开同一个文件。

![从确认分工到核实送达的实际界面回放](media/relay.gif)

## 评委三分钟体验

1. **先不填人名**，直接点「确认分工」。留意它为什么停下。点击「填入示例分工」，让小林负责，阿宁验收。确认并接手。
2. **试三次提交**。先按默认内容提交，再点「② 缺一项」并提交，最后选「③ 完整清单」再提交。看三次检查分别留下什么记录。
3. **别急着验收**。不填回执直接确认，看看能不能关单。再填入模拟回执、勾选复核并验收。试试撤销和导出，查看原话与每一版的差异。

| 收到的内容 | 留下的判断 | 接下来由谁处理 |
| --- | --- | --- |
| 已通知周先生交付时间 | 三项均未提供 | 小林提交清单 |
| 供电、状态灯 | 缺音频接口 | 小林补一项 |
| 三个字段都有值 | 仍缺送达确认 | 阿宁复核 |
| 接收人的回执及人工确认 | 已验收，可撤销 | 下一位队友可复盘 |

换一件事也可以。点「更换会议原话」，粘贴“明天前把海报发给小王，写清尺寸、格式。”，再用两行内容 `尺寸：A3` 和 `格式：PDF` 试一次。

## 哪些部分可以验证

- **本地执行**。按句式提取字段，人工补齐分工，生成交接单，核对版本，退回、复核、撤销并导出 TXT。[自动化测试导出样本](media/example.md)
- **模拟部分**。浏览器里的纪要、交接、核对由可读规则实现。一个人切换视角，示例人物、交付物与回执均为虚构。没有实时多人同步或自动发信。
- **平台实测**。我们在 Sophteam 群向 Kimi、GLM、Qwen 发起分工，三者均提示计费凭证未就绪。网页支持手动复制任务和导入 JSON 意见。平台未返回业务结果，未宣称已完成 API 联调。
- **原项目沿用**。[全天候个人 AI 秘书](https://github.com/XinMatrix/pub-ai-assistant) 记录个人转写和摘要。本仓库单独实现团队交接，提供只读单条导出工具，不附带原桌面环境或私有数据。

## 本地使用与测试

直接打开 `handoff.html`。选用桌面导出工具时需要 Python 3.10+，只用标准库。请先阅读 [数据边界](HANDOFF.md)。

```sh
python -B -m unittest discover -s tests -v
# 界面回归测试才需要 Node.js、Playwright 和 Chromium
npm install --no-save --no-package-lock playwright
npx playwright install chromium
node tests/demo.cjs
```

MIT · XinMatrix
