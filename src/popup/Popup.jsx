import { useEffect, useState } from "react";

export default function Popup() {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    chrome.storage.local.get(null, (items) => {
      const list = Object.entries(items).map(([id, data]) => ({
        id,
        ...data,
      }));
      setVideos(list);
    });
  }, []);

  const handleRemove = (id) => {
    chrome.storage.local.remove(id, () => {
      setVideos((prev) => prev.filter((v) => v.id !== id));
    });
  };

  return (
    <div className="p-4 text-sm w-64">
      <h1 className="text-lg font-bold mb-2">Pending Videos</h1>
      {videos.length === 0 ? (
        <p className="text-gray-600">No unwatched videos!</p>
      ) : (
        videos.map((video) => (
          <div key={video.id} className="mb-2 p-2 border rounded bg-white shadow">
            <a
              href={video.url}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 underline"
            >
              {video.id}
            </a>
            <p className="text-xs text-gray-600">
              {video.percentWatched.toFixed(1)}% watched
            </p>
            <button
              onClick={() => handleRemove(video.id)}
              className="text-red-500 text-xs mt-1"
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}
