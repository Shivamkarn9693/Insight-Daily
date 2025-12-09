import { FaEnvelope, FaHashtag } from 'react-icons/fa'
import TrendingSection from './TrendingSection'

const Sidebar = ({ trending, loading }) => {
  return (
    <aside className="sidebar">
      <TrendingSection articles={trending} loading={loading} />

      <div className="card newsletter">
        <div>
          <p className="chip">Stay updated</p>
          <h3>Subscribe to briefing</h3>
          <p className="muted">Weekly digest of the stories that matter.</p>
        </div>
        <form className="newsletter-form">
          <div className="input">
            <FaEnvelope size={14} />
            <input type="email" placeholder="you@example.com" />
          </div>
          <button type="submit" className="btn">
            Subscribe
          </button>
        </form>
      </div>

      <div className="card tags">
        <h3>Topics</h3>
        <div className="tag-list">
          {['Policy', 'Startups', 'AI', 'Energy', 'Health', 'Climate'].map((tag) => (
            <span key={tag} className="tag">
              <FaHashtag size={12} /> {tag}
            </span>
          ))}
        </div>
      </div>
    </aside>
  )
}

export default Sidebar

