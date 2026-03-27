<div align="center">
  <img src="icons/icon128.png" alt="Logo" width="100"/>
  <h1>AI Pentest Assistant</h1>
  <p><b>基于大语言模型（Gemini/ChatGPT/Claude）的网页渗透测试辅助插件</b></p>
  
  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
  [![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?logo=googlechrome&logoColor=white)](https://chrome.google.com/webstore)
  [![Edge Extension](https://img.shields.io/badge/Edge-Extension-0078D7?logo=microsoftedge&logoColor=white)](https://microsoftedge.microsoft.com/addons)
</div>
<img width="572" height="592" alt="image" src="https://github.com/user-attachments/assets/90f1b47b-0998-4218-8722-612f191fa942" />

---

## 🌟 简介

**AI Pentest Assistant** 是一款专为安全研究员、渗透测试工程师以及开发者设计的浏览器扩展。它能够一键提取当前网页的纯文本内容和 URL，自动结合你自定义的**系统提示词 (Prompt)**，并无缝将内容带入到你喜欢的大语言模型 (LLM) 平台中进行安全分析。

无需再手动复制网页内容、手动编写重复的提示词，让 AI 成为你的“外挂大脑”，快速发现潜在的安全漏洞、敏感信息泄露和攻击面。

## ✨ 核心功能

- 🎯 **一键提取与复制**：自动提取当前页面的纯文本内容和 URL，智能截断超长文本（防剪贴板/Token 溢出）。
- 🤖 **多 AI 平台支持**：内置支持一键跳转至 **Google Gemini**、**ChatGPT** 或 **Claude**。
- 📝 **高度自定义 Prompt**：内置弹窗界面，可随时修改和保存你的系统提示词，支持不同场景的无缝切换。
- 🔒 **纯本地执行**：所有提取逻辑均在本地浏览器完成，绝无第三方服务器数据收集，保护测试数据安全。
- ⚡ **无缝衔接**：点击执行后，自动将组合好的 `Prompt + 网页内容` 写入剪贴板，并新开标签页跳转至目标 AI 平台，你只需 `Ctrl+V` 发送即可。

## 🚀 安装指南

目前该插件支持在 Chrome、Edge 以及其他基于 Chromium 的浏览器中通过“开发者模式”本地安装。

1. **下载源码**：
   通过 Git Clone 或直接下载 ZIP 包并解压：
   ```bash
   git clone https://github.com/Shaoshi17/ContextSniper.git
   ```
2. **打开扩展程序管理页面**：
   - Chrome: 在地址栏输入 `chrome://extensions/`
   - Edge: 在地址栏输入 `edge://extensions/`
3. **开启开发者模式**：在页面右上角（或左侧栏）打开 **“开发者模式” (Developer mode)**。
4. **加载插件**：点击左上角的 **“加载已解压的扩展程序” (Load unpacked)** 按钮，选择刚才下载并解压的文件夹。
5. **固定图标**：在浏览器右上角的扩展列表中找到 "AI Pentest Assistant" 并将其固定 (Pin) 📌。

## 💡 使用方法

1. 浏览到你想要进行安全分析的目标网页。
2. 点击浏览器右上角的插件图标 <img src="icons/icon48.png" width="16" style="vertical-align: middle;">。
3. 在弹出的窗口中：
   - 选择你想要对话的 AI 平台（Gemini / ChatGPT / Claude）。
   - （可选）修改你的自定义提示词。默认提示词会设定 AI 为资深渗透测试工程师。
4. 点击 **“提取内容并发送”**。
5. 页面会提示“✅ 已复制内容，正在跳转...”，随后会自动打开你选择的 AI 平台。
6. 在 AI 平台的输入框中，直接按下 `Ctrl+V` (Windows/Linux) 或 `Cmd+V` (Mac) 粘贴并发送。

## 🛠️ 技术架构

- **Manifest V3**：遵循最新的 Chrome 扩展标准。
- **Service Worker (`background.js`)**：负责消息传递、跨域脚本注入及新标签页的创建。
- **Scripting API**：安全地向当前活跃页面注入信息提取和剪贴板写入脚本。
- **Storage API**：用于本地同步保存用户的自定义提示词和 AI 平台偏好。
- **原生 HTML/CSS/JS**：无框架依赖，极其轻量且加载迅速。

## 🤝 贡献指南

欢迎任何形式的贡献！无论是提交 Bug 报告、提出新功能建议，还是直接提交 Pull Request。

1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启一个 Pull Request

## 📜 许可证 (License)

本项目基于 **MIT 许可证** 开源 - 详情请查看 [LICENSE](LICENSE) 文件。

---
*免责声明：本工具仅供安全研究和授权的渗透测试使用。请勿将此工具用于未经授权的非法测试。*
