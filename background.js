// Listen for tab updates to detect blocked URLs instantly
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  // Only act when page starts loading (not complete, to catch it early)
  if (changeInfo.status !== 'loading') return;
  if (!tab.url || !/^https?:/.test(tab.url)) return;

  checkAndRedirect(tabId, tab.url);
});

// Check if URL matches blocked list and redirect to extension page
function checkAndRedirect(tabId, url) {
  chrome.storage.local.get({ allowedUrls: [] }, (data) => {
    const blocked = Array.isArray(data.allowedUrls) ? data.allowedUrls : [];
    if (blocked.length === 0) return;

    const matches = blocked.some(
      (u) => typeof u === 'string' && u && url.toLowerCase().includes(u.toLowerCase())
    );

    if (!matches) return;

    // Redirect to extension reminder page
    const reminderUrl = chrome.runtime.getURL('reminder.html');
    chrome.tabs.update(tabId, { url: reminderUrl });
  });
}
