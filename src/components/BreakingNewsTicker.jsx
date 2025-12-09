import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getBreakingNews } from '../services/newsApi'
import LoadingSkeleton from './LoadingSkeleton'

const BreakingNewsTicker = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      setLoading(true)
      const data = await getBreakingNews()
      if (mounted) {
        setItems(data)
        setLoading(false)
      }
    })()
    return () => {
      mounted = false
    }
  }, [])

  if (loading) {
    return (
      <div className="ticker">
        <LoadingSkeleton lines={1} />
      </div>
    )
  }

  return (
    <div className="ticker">
      <span className="badge">Breaking</span>
      <div className="ticker-track">
        {items.map((item) => (
          <Link key={item.slug} to={`/article/${item.slug}`} className="ticker-item">
            {item.title}
          </Link>
        ))}
      </div>
    </div>
  )
}

export default BreakingNewsTicker

