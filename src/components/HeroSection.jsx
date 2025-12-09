import { Link } from 'react-router-dom'
import { FaClock, FaExternalLinkAlt } from 'react-icons/fa'

const HeroSection = ({ article }) => {
  if (!article) return null

  return (
    <section className="hero card">
      <div className="hero-media">
        <img src={article.urlToImage} alt={article.title} loading="lazy" />
      </div>
      <div className="hero-content">
        <div className="chip">Top Story</div>
        <h1>{article.title}</h1>
        <p className="muted">{article.description}</p>
        <div className="meta">
          <span>
            <FaClock size={12} /> {new Date(article.publishedAt).toLocaleString()}
          </span>
          <span className="muted">{article.source}</span>
        </div>
        <div className="hero-actions">
          <Link to={`/article/${article.slug}`} className="btn">
            Read story
          </Link>
          {article.url && (
            <a className="text-link" href={article.url} target="_blank" rel="noreferrer">
              Original source <FaExternalLinkAlt size={12} />
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

export default HeroSection

