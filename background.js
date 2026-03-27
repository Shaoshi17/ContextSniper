// 监听来自 popup 的消息
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'execute_extraction') {
    handleExtractionAndRedirect(message.tabId, message.prompt, message.aiTarget)
      .then(() => {
        sendResponse({ success: true });
      })
      .catch((error) => {
        console.error('执行失败:', error);
        sendResponse({ success: false, error: error.message });
      });
    return true; // 保持消息通道开启以进行异步响应
  }
});

async function handleExtractionAndRedirect(tabId, promptPrefix, aiTarget) {
  // 注入脚本到目标标签页并执行提取
  await chrome.scripting.executeScript({
    target: { tabId: tabId },
    func: extractAndCopyContent,
    args: [promptPrefix]
  });

  // 根据选择的平台决定跳转的 URL
  let targetUrl = 'https://gemini.google.com/app';
  if (aiTarget === 'chatgpt') {
    targetUrl = 'https://chatgpt.com/';
  } else if (aiTarget === 'claude') {
    targetUrl = 'https://claude.ai/';
  }

  // 稍微延迟确保剪贴板写入完成，然后打开新标签页
  setTimeout(() => {
    chrome.tabs.create({ url: targetUrl });
  }, 500);
}

// 提取网页内容并复制到剪贴板的函数（将被注入到页面中执行）
function extractAndCopyContent(promptPrefix) {
  const url = window.location.href;
  const content = document.body.innerText;
  
  // 如果网页内容过长，截断它，避免超出大模型上下文或剪贴板限制（比如限制在 30000 字符以内）
  const maxLength = 30000;
  const truncatedContent = content.length > maxLength 
    ? content.substring(0, maxLength) + '\n...[网页内容过长，已截断]' 
    : content;

  // 构造发给大模型的最终提示词
  const finalPrompt = `${promptPrefix}\n\n目标URL: ${url}\n\n网页内容:\n${truncatedContent}`;

  // 复制文本的降级处理函数
  const copyFallback = (text) => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
    } catch (err) {
      console.error('Fallback 复制失败:', err);
    }
    document.body.removeChild(textarea);
  };

  // 尝试使用现代 Clipboard API
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(finalPrompt).catch(() => copyFallback(finalPrompt));
  } else {
    copyFallback(finalPrompt);
  }

  // 在页面上展示一个临时的提示框
  const notification = document.createElement('div');
  notification.textContent = '内容与提示词已复制！跳转后请直接粘贴 (Ctrl+V 或 Cmd+V)。';
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 25px;
    background-color: #1a73e8;
    color: white;
    font-size: 14px;
    font-weight: bold;
    border-radius: 4px;
    z-index: 2147483647; /* 保证在最顶层 */
    box-shadow: 0 4px 6px rgba(0,0,0,0.2);
    font-family: sans-serif;
    pointer-events: none;
    transition: opacity 0.5s;
  `;
  document.body.appendChild(notification);
  
  // 3秒后移除提示框
  setTimeout(() => {
    notification.style.opacity = '0';
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification);
      }
    }, 500);
  }, 2500);
}