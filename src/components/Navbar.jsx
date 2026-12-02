import { Link, NavLink } from "react-router"
import { useAuth } from "../context/AuthContext"

function Navbar() {
  const { logout, user } = useAuth()

  const linkClass = ({ isActive }) =>
    isActive ? "navbar-link active" : "navbar-link"

  const closeFurnitureMenu = (event) => {
    const menu = event.currentTarget.closest("details")

    if (menu) {
      menu.open = false
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="navbar-logo">
          ReHome<span>.</span>
        </Link>

        {/* Navigation Links */}
        <div className="navbar-links">

          {/* Home */}
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          {user && (
            <>
              {/* Dashboard */}
              <NavLink to="/dashboard" className={linkClass}>
                Dashboard
              </NavLink>

              {/* Furniture Dropdown */}
              <details className="navbar-dropdown">
                <summary className="navbar-link">
                  Furniture
                  <span className="dropdown-arrow">⌄</span>
                </summary>

                <div className="navbar-dropdown-menu">
                  <NavLink
                    to="/furniture/add"
                    onClick={closeFurnitureMenu}
                  >
                    Add Furniture
                  </NavLink>

                  <NavLink
                    to="/furniture/my"
                    onClick={closeFurnitureMenu}
                  >
                    My Furniture
                  </NavLink>

                  <NavLink
                    to="/furniture"
                    onClick={closeFurnitureMenu}
                  >
                    All Furniture
                  </NavLink>

                </div>
              </details>

              {/* Favorites */}
              <NavLink to="/favorites" className={linkClass}>
                Favorites
              </NavLink>

              {/* Exchanges */}
              <NavLink to="/exchanges" className={linkClass}>
                Exchanges
              </NavLink>

              {/* Reviews */}
              <NavLink to="/reviews" className={linkClass}>
                Reviews
              </NavLink>
            </>
          )}

        </div>

        {/* Account Actions */}
        <div className="navbar-actions">
          {user ? (
            <button
              className="navbar-logout"
              onClick={logout}
            >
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

