const defaultPrompt = "你现在是一个资深的渗透测试工程师。请分析以下网页内容和URL，找出可能存在的安全漏洞、敏感信息泄露、攻击面、框架特征或其他对渗透测试有帮助的信息。";

document.addEventListener('DOMContentLoaded', () => {
  const promptInput = document.getElementById('promptInput');
  const aiTargetSelect = document.getElementById('aiTarget');
  const executeBtn = document.getElementById('executeBtn');
  const statusDiv = document.getElementById('status');

  // 加载已保存的设置
  chrome.storage.sync.get({
    customPrompt: defaultPrompt,
    aiTarget: 'gemini'
  }, (items) => {
    promptInput.value = items.customPrompt;
    aiTargetSelect.value = items.aiTarget;
  });

  // 当选项改变时自动保存
  promptInput.addEventListener('input', saveSettings);
  aiTargetSelect.addEventListener('change', saveSettings);

  function saveSettings() {
    chrome.storage.sync.set({
      customPrompt: promptInput.value,
      aiTarget: aiTargetSelect.value
    });
  }

  // 点击执行按钮
  executeBtn.addEventListener('click', async () => {
    // 先保存最新设置
    saveSettings();

    // 禁用按钮防连点
    executeBtn.disabled = true;
    executeBtn.textContent = '提取中...';
    statusDiv.textContent = '';

    try {
      // 获取当前活跃标签页
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (!tab) {
        throw new Error('无法获取当前标签页');
      }

      // 通知 background 脚本开始执行提取和跳转任务
      chrome.runtime.sendMessage({
        action: 'execute_extraction',
        tabId: tab.id,
        prompt: promptInput.value,
        aiTarget: aiTargetSelect.value
      }, (response) => {
        if (response && response.success) {
          statusDiv.textContent = '✅ 已复制内容，正在跳转...';
          statusDiv.style.color = '#0f9d58';
          
          // 稍微延迟后关闭 popup
          setTimeout(() => {
            window.close();
          }, 1500);
        } else {
          throw new Error(response ? response.error : '未知错误');
        }
      });
    } catch (error) {
      console.error(error);
      statusDiv.textContent = '❌ 错误: ' + error.message;
      statusDiv.style.color = '#d93025';
      executeBtn.disabled = false;
      executeBtn.textContent = '提取内容并发送';
    }
  });
});