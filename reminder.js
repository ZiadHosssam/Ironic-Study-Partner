const video = document.getElementById('reminder-video');
const skipBtn = document.getElementById('skip-btn');

// Show skip button after 3 seconds
setTimeout(() => {
    skipBtn.classList.add('visible');
}, 3000);

// Close tab when video ends
video.addEventListener('ended', () => {
    chrome.tabs.getCurrent((tab) => {
        if (tab && tab.id) {
            chrome.tabs.remove(tab.id);
        }
    });
});

// Close tab when skip button is clicked
skipBtn.addEventListener('click', () => {
    chrome.tabs.getCurrent((tab) => {
        if (tab && tab.id) {
            chrome.tabs.remove(tab.id);
        }
    });
});

// Ensure video plays with sound
video.muted = false;
video.play().catch((err) => {
    console.error('Video play error:', err);
    // If autoplay fails for some reason, try muted
    video.muted = true;
    video.play().catch(() => { });
});
