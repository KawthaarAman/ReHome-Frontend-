import { useEffect, useState } from "react"
import { getFavorites, deleteFavorite } from "../services/favorites"

function Favorites() {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [deletingId, setDeletingId] = useState(null)

  // Get user's favorites
  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const data = await getFavorites()
        setFavorites(data)
      } catch (error) {
        console.log("Favorites error:", error.response?.data || error.message)
        setError("Failed to load favorites.")
      } finally {
        setLoading(false)
      }
    }

    fetchFavorites()
  }, [])

  // Remove favorite
  const handleRemoveFavorite = async (favoriteId) => {
    try {
      setDeletingId(favoriteId)
      setError("")

      await deleteFavorite(favoriteId)

      setFavorites((prevFavorites) =>
        prevFavorites.filter((favorite) => favorite._id !== favoriteId)
      )
    } catch (error) {
      console.log("Remove favorite error:", error.response?.data || error.message)
      setError("Failed to remove favorite.")
    } finally {
      setDeletingId(null)
    }
  }

  // Loading state
  if (loading) {
    return (
      <main className="favorites-page">
        <p>Loading favorites...</p>
      </main>
    )
  }

  // Error state
  if (error && favorites.length === 0) {
    return (
      <main className="favorites-page">
        <h1>My Favorites</h1>
        <p className="error-message">{error}</p>
      </main>
    )
  }

  return (
    <main className="favorites-page">
      <h1>My Favorites</h1>
      <p>Furniture you saved for later.</p>

      {error && <p className="error-message">{error}</p>}

      {favorites.length === 0 ? (
        <div className="favorites-empty">
          <h2>No favorites yet</h2>
          <p>You haven't added any furniture to your favorites.</p>
        </div>
      ) : (
        <div className="favorites-grid">
          {favorites.map((favorite) => {
            const furniture = favorite.furniture

            return (
              <div className="favorite-card" key={favorite._id}>
                <div className="favorite-card-content">
                  <h3>{furniture?.title || "Furniture item"}</h3>

                  <p>
                    {furniture?.description || "No description available."}
                  </p>

                  <p>
                    Price: {furniture?.price ?? "Not specified"}
                  </p>

                  <p>
                    Category: {furniture?.category || "Not specified"}
                  </p>

                  <p>
                    Condition: {furniture?.condition || "Not specified"}
                  </p>

                  <p>
                    Status: {furniture?.status || "Not specified"}
                  </p>

                  {furniture?.location && (
                    <p className="favorite-location">
                      📍 Location:{" "}
                      {typeof furniture.location === "object" &&
                        furniture.location.lat &&
                        furniture.location.lng ? (
                        <a
                          href={`https://www.google.com/maps?q=${furniture.location.lat},${furniture.location.lng}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="location-button"
                        >
                          View on Google Maps
                        </a>
                      ) : (
                        furniture.location
                      )}
                    </p>
                  )}

                  {furniture?.imageUrl && (
                    <img
                      src={furniture.imageUrl}
                      alt={furniture.title}
                      className="favorite-image"
                    />
                  )}

                  <button
                    onClick={() => handleRemoveFavorite(favorite._id)}
                    disabled={deletingId === favorite._id}
                  >
                    {deletingId === favorite._id
                      ? "Removing..."
                      : "Remove from Favorites"}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </main>
  )
}

export default Favorites