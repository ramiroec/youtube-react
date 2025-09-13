// src/App.js
import { useState } from 'react';
import SearchBar from './components/SearchBar';
import VideoList from './components/VideoList';
import VideoPlayer from './components/VideoPlayer';
import youtube from './api/youtube';

const App = () => {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const handleSearch = async (term: string) => {
    const response = await youtube.get('/search', { params: { q: term } });
    setVideos(response.data.items);
    setSelectedVideo(response.data.items[0]);
  };

  const handleVideoSelect = (video: any) => {
    setSelectedVideo(video);
  };

  return (
    <div className="app app-container">
      <header className="topbar">
        <div className="brand">
          <div className="logo" />
          <div>MyTube</div>
        </div>
        <div style={{ flex: 1 }}>
          <SearchBar onSearch={handleSearch} />
        </div>
      </header>

      <main className="layout">
        <section>
          <VideoPlayer video={selectedVideo} />
        </section>

        <aside>
          <VideoList videos={videos} onVideoSelect={handleVideoSelect} />
        </aside>
      </main>
    </div>
  );
};

export default App;
