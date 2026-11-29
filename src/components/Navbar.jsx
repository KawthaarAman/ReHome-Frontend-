import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { logout, user } = useAuth()

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo">
          ReHome<span>.</span>
        </Link>

        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/reviews">Reviews</Link>

          {user && (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/favorites">Favorites</Link>
              <Link to="/furniture/add">Add Furniture</Link>
              <Link to="/furniture/my">My Furniture</Link>
              <Link to="/furniture">All Furniture</Link>
              <Link to="/exchanges">All Exchanges</Link>
            </>
          )}
        </div>

        <div className="navbar-actions">
          {user ? (
            <button className="navbar-logout" onClick={logout}>
              Sign Out
            </button>
          ) : (
            <>
              <Link to="/sign-in" className="navbar-signin">
                Sign In
              </Link>

              <Link to="/sign-up" className="navbar-signup">
                Sign Up
              </Link>
            </>
          )}
        </div>

      </div>
    </nav>
  )
}

export default Navbar
