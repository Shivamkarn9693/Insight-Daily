import { useMemo, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import HomePage from './pages/HomePage'
import ArticlePage from './pages/ArticlePage'
import CategoryPage from './pages/CategoryPage'
import Header from './components/Header'
import Navbar from './components/Navbar'
import BreakingNewsTicker from './components/BreakingNewsTicker'
import Footer from './components/Footer'
import { useTheme } from './context/ThemeContext'
import './App.css'

const categories = [
  'general',
  'business',
  'technology',
  'sports',
  'health',
  'entertainment',
  'science',
  'world',
]

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const { theme } = useTheme()
  const location = useLocation()

  const title = useMemo(() => {
    if (location.pathname.startsWith('/category/')) {
      const [, , cat] = location.pathname.split('/')
      return `${cat?.toUpperCase() || 'Category'} News | Insight`
    }
    if (location.pathname.startsWith('/article/')) {
      return 'Story | Insight'
    }
    return 'Insight News | Latest headlines and analysis'
  }, [location.pathname])

  return (
    <div className={`app-shell ${theme === 'dark' ? 'theme-dark' : 'theme-light'}`}>
      <Helmet>
        <title>{title}</title>
        <meta
          name="description"
          content="Insight is a modern news experience with real-time headlines, deep dives, and curated categories."
        />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Insight News" />
      </Helmet>

      <Header onSearch={setSearchTerm} />
      <Navbar categories={categories} />
      <BreakingNewsTicker />

      <main className="page-content">
        <Routes>
          <Route path="/" element={<HomePage categories={categories} searchTerm={searchTerm} />} />
          <Route path="/article/:slug" element={<ArticlePage />} />
          <Route path="/category/:categoryId" element={<CategoryPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App
