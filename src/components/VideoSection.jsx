import { FaPlay } from 'react-icons/fa'

const VideoSection = ({ videos }) => {
  return (
    <section className="section">
      <div className="section-header">
        <h2 className="section-title">Watch</h2>
      </div>
      <div className="grid grid-2">
        {videos.map((video) => (
          <div key={video.slug} className="card video-card">
            <div className="video-thumb">
              <iframe
                src={video.videoUrl}
                title={video.title}
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <span className="play-badge">
                <FaPlay size={12} />
              </span>
            </div>
            <div className="news-body">
              <p className="muted">{video.category}</p>
              <h3>{video.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default VideoSection

