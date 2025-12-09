import { Link } from 'react-router-dom'
import { FaClock } from 'react-icons/fa'

const NewsCard = ({ article, orientation = 'vertical' }) => {
  return (
    <article className={`news-card card ${orientation}`}>
      <div className="news-image">
        <img src={article.urlToImage} alt={article.title} loading="lazy" />
        <span className="category-tag">{article.category}</span>
      </div>
      <div className="news-body">
        <Link to={`/article/${article.slug}`}>
          <h3>{article.title}</h3>
        </Link>
        <p className="muted">{article.description}</p>
        <div className="meta">
          <span>
            <FaClock size={12} /> {new Date(article.publishedAt).toLocaleDateString()}
          </span>
          <span className="muted">{article.source}</span>
        </div>
      </div>
    </article>
  )
}

export default NewsCard

