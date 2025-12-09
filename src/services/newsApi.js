import mockArticles from '../data/mockData'

const API_KEY = import.meta.env.VITE_NEWS_API_KEY
const BASE_URL = 'https://newsapi.org/v2'
const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80'

let cachedArticles = []

const slugify = (text = '') =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')

const normalizeArticle = (article, category = 'general', index = 0) => {
  const safeTitle = article.title || 'Untitled story'
  return {
    title: safeTitle,
    description: article.description || article.content || '',
    url: article.url,
    urlToImage: article.urlToImage || FALLBACK_IMAGE,
    publishedAt: article.publishedAt || new Date().toISOString(),
    content: article.content || article.description || '',
    author: article.author || 'News Desk',
    source: article.source?.name || 'Insight Wire',
    category,
    slug: `${slugify(safeTitle)}-${index}`,
  }
}

const fetchFromApi = async (endpoint) => {
  if (!API_KEY) {
    return { articles: mockArticles }
  }

  const url = `${BASE_URL}${endpoint}&apiKey=${API_KEY}`

  try {
    const response = await fetch(url)
    if (!response.ok) throw new Error('API error')
    const data = await response.json()
    if (!data.articles?.length) throw new Error('No data')
    return data
  } catch (err) {
    console.warn('Falling back to mock data:', err.message)
    return { articles: mockArticles }
  }
}

export const getTopHeadlines = async (category = 'general') => {
  const data = await fetchFromApi(`/top-headlines?country=us&category=${category}`)
  return {
    ...data,
    articles: data.articles.map((article, index) => normalizeArticle(article, category, index)),
  }
}

export const getAllArticles = async () => {
  if (cachedArticles.length) return cachedArticles
  const categories = ['general', 'business', 'technology', 'sports', 'health']
  const results = await Promise.all(categories.map((cat) => getTopHeadlines(cat)))
  cachedArticles = results.flatMap((res) => res.articles)
  return cachedArticles
}

export const getArticlesByCategory = async (category) => {
  if (cachedArticles.length) {
    const filtered = cachedArticles.filter((item) => item.category === category)
    if (filtered.length) return filtered
  }
  const res = await getTopHeadlines(category)
  cachedArticles = [...cachedArticles, ...res.articles]
  return res.articles
}

export const getArticleBySlug = async (slug) => {
  const articles = await getAllArticles()
  return articles.find((item) => item.slug === slug)
}

export const getBreakingNews = async () => {
  const res = await getTopHeadlines('general')
  return res.articles.slice(0, 8)
}

export const attachVideoFallbacks = (articles = []) =>
  articles.slice(0, 4).map((article, idx) => ({
    ...article,
    videoUrl: article.videoUrl || `https://www.youtube.com/embed/g7T1kgqvV8c?autoplay=0&rel=0&start=${idx * 10}`,
  }))

