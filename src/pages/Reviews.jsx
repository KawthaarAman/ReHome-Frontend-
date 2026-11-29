import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Reviews() {
  const { user } = useAuth()

  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  // Reviews about the logged-in user
  const [myReviews, setMyReviews] = useState([])
  const [myReviewsLoading, setMyReviewsLoading] = useState(true)

  // Users for the dropdown
  const [users, setUsers] = useState([])
  const [usersLoading, setUsersLoading] = useState(true)

  // Add review states
  const [reviewedUser, setReviewedUser] = useState("")
  const [rating, setRating] = useState("5")
  const [comment, setComment] = useState("")
  const [submitting, setSubmitting] = useState(false)

  // Edit review states
  const [editingReviewId, setEditingReviewId] = useState(null)
  const [editRating, setEditRating] = useState("5")
  const [editComment, setEditComment] = useState("")
  const [savingEdit, setSavingEdit] = useState(false)

  // Delete review state
  const [deletingId, setDeletingId] = useState(null)

  // Get all reviews
  useEffect(() => {
    const getReviews = async () => {
      try {
        const response = await api.get("/api/reviews")
        setReviews(response.data)
      } catch (error) {
        console.log("Reviews error:", error.response?.data || error.message)
        setError("Failed to load reviews.")
      } finally {
        setLoading(false)
      }
    }

    getReviews()
  }, [])

  // Get reviews about the logged-in user
  useEffect(() => {
    const getMyReviews = async () => {
      const userId = user?._id || user?.id

      if (!userId) {
        setMyReviews([])
        setMyReviewsLoading(false)
        return
      }

      try {
        setMyReviewsLoading(true)

        const response = await api.get(`/api/reviews/${userId}`)
        setMyReviews(response.data)
      } catch (error) {
        console.log(
          "My reviews error:",
          error.response?.data || error.message
        )
      } finally {
        setMyReviewsLoading(false)
      }
    }

    getMyReviews()
  }, [user])

  // Get users for the dropdown
  useEffect(() => {
    const getUsers = async () => {
      if (!user) {
        setUsersLoading(false)
        return
      }

      try {
        const response = await api.get("/api/reviews/users")
        setUsers(response.data)
      } catch (error) {
        console.log("Users error:", error.response?.data || error.message)
        setError("Failed to load users.")
      } finally {
        setUsersLoading(false)
      }
    }

    getUsers()
  }, [user])

  // Add a review
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    if (!reviewedUser || !comment.trim()) {
      setError("Please fill in all fields.")
      return
    }

    try {
      setSubmitting(true)

      await api.post("/api/reviews", {
        reviewedUser: reviewedUser,
        rating: Number(rating),
        comment: comment.trim()
      })

      // Refresh reviews to get populated user details
      const refreshedReviews = await api.get("/api/reviews")
      setReviews(refreshedReviews.data)

      // Refresh reviews about the logged-in user
      const userId = user?._id || user?.id

      if (userId) {
        const myReviewsResponse = await api.get(`/api/reviews/${userId}`)
        setMyReviews(myReviewsResponse.data)
      }

      setReviewedUser("")
      setRating("5")
      setComment("")
      setSuccess("Review added successfully!")
    } catch (error) {
      console.log("Add review error:", error.response?.data || error.message)
      setError(error.response?.data?.message || "Failed to add review.")
    } finally {
      setSubmitting(false)
    }
  }

  // Check if the logged-in user owns this review
  const isReviewOwner = (review) => {
    const reviewerId =
      typeof review.reviewer === "object"
        ? review.reviewer?._id
        : review.reviewer

    const currentUserId = user?._id || user?.id

    return (
      currentUserId &&
      reviewerId &&
      String(reviewerId) === String(currentUserId)
    )
  }

  // Start editing a review
  const handleStartEdit = (review) => {
    setEditingReviewId(review._id)
    setEditRating(String(review.rating))
    setEditComment(review.comment)
    setError("")
    setSuccess("")
  }

  // Save edited review
  const handleUpdateReview = async (e, reviewId) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    if (!editComment.trim()) {
      setError("Please enter a comment.")
      return
    }

    try {
      setSavingEdit(true)

      await api.put(`/api/reviews/${reviewId}`, {
        rating: Number(editRating),
        comment: editComment.trim()
      })

      setReviews((prevReviews) =>
        prevReviews.map((review) =>
          review._id === reviewId
            ? {
              ...review,
              rating: Number(editRating),
              comment: editComment.trim()
            }
            : review
        )
      )

      setEditingReviewId(null)
      setSuccess("Review updated successfully!")
    } catch (error) {
      console.log("Update review error:", error.response?.data || error.message)
      setError(error.response?.data?.message || "Failed to update review.")
    } finally {
      setSavingEdit(false)
    }
  }

  // Delete a review
  const handleDeleteReview = async (reviewId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this review?"
    )

    if (!confirmDelete) return

    setError("")
    setSuccess("")

    try {
      setDeletingId(reviewId)

      await api.delete(`/api/reviews/${reviewId}`)

      setReviews((prevReviews) =>
        prevReviews.filter((review) => review._id !== reviewId)
      )

      setSuccess("Review deleted successfully!")
    } catch (error) {
      console.log("Delete review error:", error.response?.data || error.message)
      setError(error.response?.data?.message || "Failed to delete review.")
    } finally {
      setDeletingId(null)
    }
  }

  if (loading) {
    return <p>Loading reviews...</p>
  }

  return (
    <main className="reviews-page">
      <h1>Reviews</h1>
      <p>See what users say about their exchange experiences.</p>

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      {/* Add Review Form */}
      {user && (
        <section className="add-review-section">
          <h2>Write a Review</h2>

          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="reviewedUser">Select User</label>

              <select
                id="reviewedUser"
                value={reviewedUser}
                onChange={(e) => setReviewedUser(e.target.value)}
                required
                disabled={usersLoading || users.length === 0}
              >
                <option value="">
                  {usersLoading
                    ? "Loading users..."
                    : users.length === 0
                      ? "No users available"
                      : "Choose a user"}
                </option>

                {users.map((reviewUser) => (
                  <option key={reviewUser._id} value={reviewUser._id}>
                    {reviewUser.username}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="rating">Rating</label>

              <select
                id="rating"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              >
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Very Good</option>
                <option value="3">3 - Good</option>
                <option value="2">2 - Fair</option>
                <option value="1">1 - Poor</option>
              </select>
            </div>

            <div>
              <label htmlFor="comment">Comment</label>

              <textarea
                id="comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your experience..."
                rows="4"
                required
              />
            </div>

            <button type="submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        </section>
      )}

      {!user && <p>Sign in to write a review.</p>}

      {/* Reviews About Me */}
      {user && (
        <section className="my-reviews-section">
          <h2>Reviews About Me</h2>

          {myReviewsLoading ? (
            <p>Loading your reviews...</p>
          ) : myReviews.length === 0 ? (
            <div>
              <h3>No reviews yet</h3>
              <p>No one has reviewed you yet.</p>
            </div>
          ) : (
            <div className="reviews-list">
              {myReviews.map((review) => (
                <div className="review-card" key={review._id}>
                  <h3>
                    {review.reviewer?.username || "User"}
                  </h3>

                  <p>Rating: {review.rating} / 5 ⭐</p>
                  <p>{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Display All Reviews */}
      <section className="reviews-list-section">
        <h2>All Reviews</h2>

        {reviews.length === 0 ? (
          <div className="reviews-empty">
            <h3>No reviews yet</h3>
            <p>Be the first to share your experience!</p>
          </div>
        ) : (
          <div className="reviews-list">
            {reviews.map((review) => (
              <div className="review-card" key={review._id}>
                {editingReviewId === review._id ? (
                  // Edit Form
                  <form
                    onSubmit={(e) =>
                      handleUpdateReview(e, review._id)
                    }
                  >
                    <h3>Edit Review</h3>

                    <label>Rating</label>

                    <select
                      value={editRating}
                      onChange={(e) => setEditRating(e.target.value)}
                    >
                      <option value="5">5 - Excellent</option>
                      <option value="4">4 - Very Good</option>
                      <option value="3">3 - Good</option>
                      <option value="2">2 - Fair</option>
                      <option value="1">1 - Poor</option>
                    </select>

                    <label>Comment</label>

                    <textarea
                      value={editComment}
                      onChange={(e) => setEditComment(e.target.value)}
                      rows="4"
                      required
                    />

                    <button type="submit" disabled={savingEdit}>
                      {savingEdit ? "Saving..." : "Save Changes"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setEditingReviewId(null)}
                    >
                      Cancel
                    </button>
                  </form>
                ) : (
                  // Review Details
                  <>
                    <h3>
                      {review.reviewer?.username || "User"}
                    </h3>

                    <p>Rating: {review.rating} / 5 ⭐</p>
                    <p>{review.comment}</p>

                    <p>
                      Reviewed user:{" "}
                      {review.reviewedUser?.username ||
                        (typeof review.reviewedUser === "string"
                          ? review.reviewedUser
                          : "User")}
                    </p>

                    {isReviewOwner(review) && (
                      <div>
                        <button
                          type="button"
                          onClick={() => handleStartEdit(review)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteReview(review._id)}
                          disabled={deletingId === review._id}
                        >
                          {deletingId === review._id
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default Reviews
