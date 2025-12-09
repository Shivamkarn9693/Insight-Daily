import { NavLink } from 'react-router-dom'

const Navbar = ({ categories }) => {
  return (
    <nav className="navbar">
      <div className="nav-links">
        {categories.map((cat) => (
          <NavLink
            key={cat}
            to={`/category/${cat}`}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export default Navbar

