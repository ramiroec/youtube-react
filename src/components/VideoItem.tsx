// src/components/VideoItem.tsx

const VideoItem = ({ video, onVideoSelect }: { video: any; onVideoSelect: (video: any) => void }) => {
  return (
    <div onClick={() => onVideoSelect(video)} className="video-item" style={{ cursor: 'pointer', marginBottom: 8 }}>
      <img className="video-thumb" src={video.snippet.thumbnails.medium?.url || video.snippet.thumbnails.default.url} alt={video.snippet.title} />
      <div>
        <div className="video-title">{video.snippet.title}</div>
        <div className="video-sub">{video.snippet.channelTitle}</div>
      </div>
    </div>
  );
};

export default VideoItem;
