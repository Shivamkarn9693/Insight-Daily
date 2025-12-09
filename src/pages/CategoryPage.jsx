import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { getArticlesByCategory } from '../services/newsApi'
import NewsCard from '../components/NewsCard'
import LoadingSkeleton from '../components/LoadingSkeleton'

const CategoryPage = () => {
  const { categoryId } = useParams()
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      setLoading(true)
      const data = await getArticlesByCategory(categoryId)
      if (mounted) {
        setArticles(data)
        setLoading(false)
      }
    })()
    return () => {
      mounted = false
    }
  }, [categoryId])

  return (
    <section className="section">
      <Helmet>
        <title>{categoryId} news | Insight</title>
        <meta name="description" content={`Latest ${categoryId} stories`} />
      </Helmet>
      <div className="section-header">
        <h1 className="section-title">{categoryId} news</h1>
      </div>
      <div className="grid grid-3">
        {loading
          ? Array.from({ length: 6 }).map((_, idx) => <LoadingSkeleton key={idx} image="120px" />)
          : articles.map((article) => <NewsCard key={article.slug} article={article} />)}
      </div>
    </section>
  )
}

export default CategoryPage

