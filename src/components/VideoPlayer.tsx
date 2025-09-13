// src/components/VideoPlayer.tsx

const VideoPlayer = ({ video }: { video: any }) => {
  if (!video) {
    return <div style={{ color: 'var(--muted)' }}>No hay video seleccionado</div>;
  }

  const videoSrc = `https://www.youtube.com/embed/${video.id.videoId}`;

  return (
    <div className="player-card">
      <iframe
        src={videoSrc}
        title="Video Player"
        className="video-iframe"
        frameBorder="0"
        allowFullScreen
      />
    </div>
  );
};

export default VideoPlayer;
