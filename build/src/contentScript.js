let currentVideoId = null;
let trackInterval = null;

function getVideoID() {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get("v");
}

function startTracking() {
  const video = document.querySelector("video");
  if (!video) return;

  const videoID = getVideoID();
  if (!videoID) return;

  currentVideoId = videoID;

  trackInterval = setInterval(() => {
    if (!chrome.runtime?.id) {
      clearInterval(trackInterval);
      return;
    }

    if (video.duration) {
      const percent = (video.currentTime / video.duration) * 100;
      if (percent < 90) {
        chrome.storage.local.set({
          [videoID]: {
            timestamp: Date.now(),
            percentWatched: percent,
            url: window.location.href,
          },
        });
      } else {
        chrome.storage.local.remove(videoID);
        clearInterval(trackInterval);
      }
    }
  }, 10000);
}

function main() {
  setInterval(() => {
    const newVideoId = getVideoID();
    if (newVideoId && newVideoId !== currentVideoId) {
      if (trackInterval) {
        clearInterval(trackInterval);
      }
      startTracking();
    }
  }, 1000); 
}

main();