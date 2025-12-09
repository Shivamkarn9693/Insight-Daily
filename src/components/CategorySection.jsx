import NewsCard from './NewsCard'
import LoadingSkeleton from './LoadingSkeleton'

const CategorySection = ({ title, articles, loading }) => {
  return (
    <section className="section">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
      </div>
      <div className="grid grid-3">
        {loading
          ? Array.from({ length: 3 }).map((_, idx) => <LoadingSkeleton key={idx} image="140px" />)
          : articles.map((article) => <NewsCard key={article.slug} article={article} />)}
      </div>
    </section>
  )
}

export default CategorySection

