import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { logout, user } = useAuth()
  return (
    <nav>
      <Link to='/'>Homepage</Link>
      <Link to='/reviews'>Reviews</Link>
      {user
        ?
        (<>
          <Link to='/dashboard'>Dashboard</Link>
          <Link to='/favorites'>Favorites</Link>
          <Link to='/furniture/add'>Add Furniture</Link>
          <Link to='/furniture/my'>My Furniture</Link>
          <Link to='/furniture'>All Furniture</Link>
          <Link to='/exchanges'>All Exchanges</Link>


          <button onClick={logout}>Sign Out</button>
        </>) :
        (<>
          <Link to='/sign-up'>Sign Up</Link>
          <Link to='/sign-in'>Sign In</Link>
        </>)}
    </nav>
  )
}

export default Navbar