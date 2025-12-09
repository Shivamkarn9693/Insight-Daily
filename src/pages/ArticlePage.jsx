import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { FaArrowLeft, FaClock, FaShareAlt } from 'react-icons/fa'
import { getArticleBySlug, getArticlesByCategory } from '../services/newsApi'
import NewsCard from '../components/NewsCard'
import LoadingSkeleton from '../components/LoadingSkeleton'

const ArticlePage = () => {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [article, setArticle] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      setLoading(true)
      const found = await getArticleBySlug(slug)
      if (!mounted) return
      setArticle(found)
      if (found?.category) {
        const similar = await getArticlesByCategory(found.category)
        if (mounted) setRelated(similar.filter((item) => item.slug !== slug).slice(0, 3))
      }
      setLoading(false)
    })()
    return () => {
      mounted = false
    }
  }, [slug])

  if (loading) {
    return (
      <div className="section">
        <LoadingSkeleton image="260px" lines={6} />
      </div>
    )
  }

  if (!article) {
    return (
      <div className="section card" style={{ padding: '2rem' }}>
        <p>Story not found.</p>
      </div>
    )
  }

  return (
    <article className="article-page">
      <Helmet>
        <title>{article.title} | Insight</title>
        <meta name="description" content={article.description} />
        <link rel="canonical" href={window.location.href} />
      </Helmet>
      <button className="btn" onClick={() => navigate(-1)}>
        <FaArrowLeft size={12} /> Back
      </button>

      <h1>{article.title}</h1>
      <div className="meta">
        <span>
          <FaClock size={12} /> {new Date(article.publishedAt).toLocaleString()}
        </span>
        <span className="muted">{article.author}</span>
        <span className="muted">{article.source}</span>
      </div>
      <div className="article-hero">
        <img src={article.urlToImage} alt={article.title} />
      </div>
      <p className="lead">{article.description}</p>
      <p>{article.content}</p>
      <div className="meta">
        <span className="chip">{article.category}</span>
        {article.url && (
          <a href={article.url} target="_blank" rel="noreferrer" className="text-link">
            Share <FaShareAlt size={12} />
          </a>
        )}
      </div>

      <section className="section">
        <div className="section-header">
          <h3 className="section-title">Related</h3>
        </div>
        <div className="grid grid-3">
          {related.length === 0
            ? Array.from({ length: 3 }).map((_, idx) => <LoadingSkeleton key={idx} image="120px" />)
            : related.map((item) => <NewsCard key={item.slug} article={item} />)}
        </div>
      </section>
    </article>
  )
}

export default ArticlePage

