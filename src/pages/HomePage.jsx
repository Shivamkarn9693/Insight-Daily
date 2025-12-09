import { useEffect, useMemo, useState } from 'react'
import HeroSection from '../components/HeroSection'
import CategorySection from '../components/CategorySection'
import Sidebar from '../components/Sidebar'
import VideoSection from '../components/VideoSection'
import { attachVideoFallbacks, getAllArticles, getArticlesByCategory } from '../services/newsApi'

const HomePage = ({ categories, searchTerm }) => {
  const [featured, setFeatured] = useState(null)
  const [trending, setTrending] = useState([])
  const [videos, setVideos] = useState([])
  const [categoryArticles, setCategoryArticles] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      setLoading(true)
      const all = await getAllArticles()
      if (!mounted) return
      setFeatured(all[0])
      setTrending(all.slice(1, 5))
      setVideos(attachVideoFallbacks(all.slice(5, 9)))

      const categoryData = {}
      const promises = categories.slice(0, 3).map(async (cat) => {
        const data = await getArticlesByCategory(cat)
        categoryData[cat] = data.slice(0, 3)
      })
      await Promise.all(promises)

      if (mounted) {
        setCategoryArticles(categoryData)
        setLoading(false)
      }
    })()
    return () => {
      mounted = false
    }
  }, [categories])

  const filteredCategories = useMemo(() => {
    if (!searchTerm) return categoryArticles
    const result = {}
    Object.keys(categoryArticles).forEach((key) => {
      result[key] = categoryArticles[key].filter((article) =>
        article.title.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    })
    return result
  }, [categoryArticles, searchTerm])

  return (
    <div className="layout-grid">
      <div>
        <HeroSection article={featured} />

        {Object.entries(filteredCategories).map(([key, articles]) => (
          <CategorySection
            key={key}
            title={key.charAt(0).toUpperCase() + key.slice(1)}
            articles={articles}
            loading={loading}
          />
        ))}

        <VideoSection videos={videos} />
      </div>
      <Sidebar trending={trending} loading={loading} />
    </div>
  )
}

export default HomePage

