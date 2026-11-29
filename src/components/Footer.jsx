
import { Link } from "react-router"

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            ReHome<span>.</span>
          </Link>

          <p>
            Give furniture a second life.
            Discover, exchange, and make every piece matter.
          </p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/furniture">Furniture</Link>
          <Link to="/reviews">Reviews</Link>
        </div>

        <div className="footer-message">
          <h3>Our Purpose</h3>
          <p>
            Making furniture reuse simple, meaningful,
            and accessible to everyone.
          </p>
          <span>♡ Give it a new home.</span>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ReHome. All rights reserved.</p>
        <p>Made with ♡ for a better home.</p>
      </div>
    </footer>
  )
}

export default Footer
