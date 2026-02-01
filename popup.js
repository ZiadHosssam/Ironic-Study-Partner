const urlInput = document.getElementById('url-input');
const addBtn = document.getElementById('add-btn');
const urlList = document.getElementById('url-list');
const emptyState = document.getElementById('empty-state');

let blockedUrls = [];

// Load saved URLs on popup open
document.addEventListener('DOMContentLoaded', () => {
  chrome.storage.local.get({ allowedUrls: [] }, (data) => {
    blockedUrls = data.allowedUrls || [];
    renderList();
  });
});

// Add URL
addBtn.addEventListener('click', addUrl);
urlInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addUrl();
});

function addUrl() {
  const url = urlInput.value.trim().toLowerCase();
  if (!url) return;

  // Basic cleanup - remove http/https and trailing slashes
  const cleanUrl = url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  if (blockedUrls.includes(cleanUrl)) {
    urlInput.value = '';
    return;
  }

  blockedUrls.push(cleanUrl);
  saveAndRender();
  urlInput.value = '';
  urlInput.focus();
}

// Delete URL
function deleteUrl(index) {
  blockedUrls.splice(index, 1);
  saveAndRender();
}

// Save to storage and re-render
function saveAndRender() {
  chrome.storage.local.set({ allowedUrls: blockedUrls }, renderList);
}

// Render the URL list
function renderList() {
  urlList.innerHTML = '';

  if (blockedUrls.length === 0) {
    emptyState.classList.remove('hidden');
  } else {
    emptyState.classList.add('hidden');

    blockedUrls.forEach((url, index) => {
      const li = document.createElement('li');
      li.className = 'url-item';
      li.innerHTML = `
        <span class="url-text">${escapeHtml(url)}</span>
        <button class="btn-delete" data-index="${index}">×</button>
      `;
      urlList.appendChild(li);
    });

    // Add delete listeners
    urlList.querySelectorAll('.btn-delete').forEach(btn => {
      btn.addEventListener('click', () => {
        deleteUrl(parseInt(btn.dataset.index));
      });
    });
  }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
