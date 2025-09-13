// src/components/VideoList.tsx
import VideoItem from './VideoItem';

const VideoList = ({ videos, onVideoSelect }: { videos: any[]; onVideoSelect: (video: any) => void }) => {
  return (
    <div className="list-card">
      {videos.map((video) => (
        <VideoItem key={video.id.videoId} video={video} onVideoSelect={onVideoSelect} />
      ))}
    </div>
  );
};

export default VideoList;
