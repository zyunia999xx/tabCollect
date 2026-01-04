document.addEventListener('DOMContentLoaded', async () => {
  const countEl = document.getElementById('count');
  const copyBtn = document.getElementById('copyBtn');
  const statusEl = document.getElementById('status');

  // 全ウィンドウのタブを取得
  const tabs = await chrome.tabs.query({});
  const tabData = tabs.filter(tab => tab.url).map(tab => ({
    title: tab.title || 'No Title',
    url: tab.url
  }));

  countEl.textContent = `${tabData.length} タブ`;

  copyBtn.addEventListener('click', async () => {
    try {
      const text = tabData.map(t => `${t.title}\n${t.url}`).join('\n\n');
      await navigator.clipboard.writeText(text);
      statusEl.textContent = 'コピーしました!';
      statusEl.className = 'success';
    } catch (err) {
      statusEl.textContent = 'コピーに失敗しました';
      statusEl.className = 'error';
    }
  });
});
