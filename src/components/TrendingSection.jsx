import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import LoadingSkeleton from './LoadingSkeleton'

const TrendingSection = ({ articles, loading }) => {
  return (
    <section className="section card trending">
      <div className="section-header">
        <h3 className="section-title">Trending</h3>
      </div>
      <div className="trending-list">
        {loading
          ? Array.from({ length: 4 }).map((_, idx) => <LoadingSkeleton key={idx} lines={2} />)
          : articles.map((article, idx) => (
              <Link key={article.slug} to={`/article/${article.slug}`} className="trending-item">
                <span className="rank">#{idx + 1}</span>
                <div>
                  <p className="muted">{article.category}</p>
                  <h4>{article.title}</h4>
                </div>
                <FaArrowRight size={14} />
              </Link>
            ))}
      </div>
    </section>
  )
}

export default TrendingSection

