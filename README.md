# 全天候个人 AI 秘书｜Sophteam 多智能体协作

**戴着耳机交代一句话，后台接力查资料、起草和核对。结果回到耳机，最后由本人决定。**

鑫创矩阵 · 码力全开 AI 加速营大理站 · AI × 协作 · 方向一

[下载语音交互演示](https://github.com/XinMatrix/pub-ai-assistant-dali/raw/refs/heads/main/index.html)　·　[66 秒协作短片](media/voice.mp4)　·　[原个人版体验](https://xinmatrix.top/ledger/all-day-ai-secretary/demo.html)　·　[技术说明](DESIGN.md)

![个人秘书委派任务，核对助手发现遗漏并退给执行助手](media/voice.png)

## 评委三分钟体验

1. **先听一条指令。** 下载 `index.html` 后双击，用浏览器打开，点「播放体验」。无需注册、安装或密钥。若浏览器直接显示源码，可 [下载 ZIP](https://github.com/XinMatrix/pub-ai-assistant-dali/archive/refs/heads/main.zip) 解压后打开。
2. **看三位助手怎么配合。** Kimi 记住“先给我看，别直接发”。GLM 在资料中找到两项，Qwen 指出少了音频接口。GLM 补查后再交回核对。可点「查看原话与依据」检查模拟资料。
3. **试两种决定。** 先选择保留草稿和提醒，再点「重新决定」确认内容暂不发送。两次都不会真的发消息。可下载清单作为体验结果。

**实现边界**　这是语音与后台联动的交互原型，使用合成语音和预设数据。已在 Sophteam 群发起三角色任务，平台当时提示计费凭证未就绪。没有将模拟回执算作云端结果。[查看平台实测](SOPHTEAM.md)

## 想亲手改一份清单？

[下载独立交接工具](https://github.com/XinMatrix/pub-ai-assistant-dali/raw/refs/heads/main/handoff.html)，试着把“已通知”当成提交结果。工具会对真实填入的字段做规则核对，保留退回记录。它还支持手动复制群任务、导入 JSON 意见、人工复核和撤销。

[交接工具使用与测试](TOOLS.md) · [交接规则及桌面适配](HANDOFF.md) · [80 号作品思路](https://xinmatrix.top/#/ledger/all-day-ai-secretary) · [原版源码](https://github.com/XinMatrix/pub-ai-assistant)

MIT · XinMatrix
