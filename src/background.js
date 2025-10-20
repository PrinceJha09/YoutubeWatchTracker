
chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create("checkUnwatched", { periodInMinutes: 60 });
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "checkUnwatched") {
    chrome.storage.local.get(null, (items) => {
      const now = Date.now();
      for (const [videoID, data] of Object.entries(items)) {
        if (now - data.timestamp >= 24 * 60 * 60 * 1000) {
          showReminder(videoID, data.url);
        }
      }
    });
  }
});

chrome.notifications.onButtonClicked.addListener((notifId, btnIdx) => {
  chrome.storage.local.get(notifId, (result) => {
    const videoData = result[notifId];
    if (videoData) {
      if (btnIdx === 0) {
        chrome.tabs.create({ url: videoData.url });
      }
      chrome.storage.local.remove(notifId);
    }
  });
});

function showReminder(videoID, url) {
  chrome.notifications.create(videoID, {
    type: "basic",
    iconUrl: "assets/icon128.png",
    title: "Unwatched YouTube Video",
    message: "Yeh video abhi tak adhoora hai. Dekhna hai?",
    buttons: [
      { title: "Open Video" },
      { title: "Ignore" }
    ],
    priority: 2,
  });
}
