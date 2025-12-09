import { FaGithub, FaGlobe, FaTwitter } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <span className="brand-mark">Insight</span>
        <p className="muted">Independent, fast, and beautifully readable news experience.</p>
      </div>
      <div className="footer-links">
        <a href="https://newsapi.org" target="_blank" rel="noreferrer">
          Powered by NewsAPI
        </a>
        <div className="footer-social">
          {[FaTwitter, FaGithub, FaGlobe].map((Icon, idx) => (
            <a key={idx} href="#" aria-label="Social">
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer

