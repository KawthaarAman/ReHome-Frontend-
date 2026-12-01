import api from "./api"

// Get all my favorites
export async function getFavorites() {
  const response = await api.get("/api/favorites")
  return response.data
}

// Add furniture to favorites
export async function addFavorite(furnitureId) {
  const response = await api.post("/api/favorites", {
    furniture: furnitureId
  })
  return response.data
}

// Get favorites for a specific user
export async function getUserFavorites(userId) {
  const response = await api.get(`/api/favorites/${userId}`)
  return response.data
}

// Get one favorite by its ID
export async function getFavoriteById(favoriteId) {
  const response = await api.get(`/api/favorites/favorite/${favoriteId}`)
  return response.data
}

// Remove favorite
export async function deleteFavorite(favoriteId) {
  const response = await api.delete(`/api/favorites/${favoriteId}`)
  return response.data
}
