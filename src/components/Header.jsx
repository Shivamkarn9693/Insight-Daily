import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { FaMoon, FaSearch, FaSun } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'

const Header = ({ onSearch }) => {
  const { theme, toggleTheme } = useTheme()
  const [term, setTerm] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(term)
    if (term) navigate('/')
  }

  return (
    <header className="header">
      <div className="header-bar">
        <Link to="/" className="brand">
          <span className="brand-mark">Insight</span>
          <span className="brand-sub">Daily</span>
        </Link>
        <div className="header-controls">
          <form className="search" onSubmit={handleSubmit}>
            <FaSearch size={14} />
            <input
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="Search headlines"
              aria-label="Search news"
            />
          </form>
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header

