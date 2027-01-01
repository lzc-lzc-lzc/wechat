# 兰亭村角色聊天

微信的四位联系人和花语论坛的 33 位角色共用一个 Cloudflare Worker。陈实的微信保留注销状态。只有神秘小驴友的私信会在出现「兰亭村安全网」时直接回复游戏目录下的 `safety.html` 网址。该线索不调用模型，页面暂未制作。

## 开启实时回复

1. 在 BeatAPI 撤销发过聊天的旧密钥，创建游戏专用的新密钥。先确认可用模型并设置消费上限。默认使用 `deepseek-v4.1-flash`，可以在根目录的 `wrangler.toml` 中修改 `BEATAPI_MODEL`。
2. [部署到 Cloudflare Workers](https://deploy.workers.cloudflare.com/?url=https://github.com/lzc-lzc-lzc/wechat)。登录 Cloudflare 后，在部署向导中把新密钥填到 `BEATAPI_API_KEY`。如果没有提示，进入该 Worker 的 Settings → Variables and Secrets，添加同名 **Secret** 并部署。密钥只填在 Cloudflare 的秘密变量里。不要把它填入示例文件、GitHub、游戏网页或对话。
3. 复制部署后公开的 Worker 地址。打开仓库根目录的 `chat-config.js`，只填公开地址并加上 `/chat`，如 `window.LANTING_CHAT_ENDPOINT = 'https://lanting-dialogue.example.workers.dev/chat';`。保存到 GitHub Pages 使用的分支，待发布完成后刷新游戏。把地址留空可切回预设回复。若要停用付费调用，还应禁用 Worker 或撤销密钥。
4. 打开微信给妈妈发消息，确认输入框上方显示「AI 角色回复」且收到正常答复。再登录花语论坛，点评论头像测试私信。安全网关键词走固定剧情，不能用于测试模型连接。

## 维护

- 从项目根目录执行 `node proxy/test.mjs` 可运行模拟测试，无需密钥。用命令行部署时可以执行 `npx wrangler deploy`，随后执行 `npx wrangler secret put BEATAPI_API_KEY`，按提示输入新密钥。
- 游戏域名变化时，同步修改 `GAME_ORIGIN`，只写协议和域名，不带路径或末尾斜杠。Worker 仅接受该来源的浏览器跨域请求。来源检查和游戏里的论坛登录无法阻止脚本直接调用公开接口。
- 每条消息限 400 字符。每次只发送当前角色的设定、当前消息和至多五轮该角色的模型对话给 BeatAPI。网页在当前标签页的会话存储中为每人保留最近 40 轮，Worker 代码不主动记录对话。不要在游戏中输入私人信息。
- 每分钟每个 IP 最多 8 次调用，共用的限流键设为每分钟 35 次。Cloudflare 的限流按接入位置统计，无法保证全局消费上限。公开游戏前请在服务商侧控制预算，必要时加访问验证。
- 如出现连接错误，检查密钥、模型权限、余额、允许来源和接口路径。超时或限流时页面提示重发。上游接口固定为 [BeatAPI 文本接口](https://beatapi.io/zh/docs/text-api)，前端不能指定其他上游地址或模型。
