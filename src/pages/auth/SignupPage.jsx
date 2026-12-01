import { useState } from "react"
import { useNavigate } from "react-router"
import { signUp } from "../../services/authService"

function Signup() {
  const navigate = useNavigate()

  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    passwordConf: "",
    phone: ""
  })

  const { username, password, passwordConf, phone } = formData

  // Handle input changes
  function handleChange(event) {
    setError("")

    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    })
  }

  // Handle sign up
  async function handleSubmit(event) {
    event.preventDefault()
    setError("")

    if (password !== passwordConf) {
      setError("Passwords do not match.")
      return
    }

    try {
      setSubmitting(true)

      await signUp(formData)

      navigate("/sign-in")
    } catch (err) {
      console.log("Sign up error:", err)

      setError(
        err?.response?.data?.message || "Failed to sign up. Please try again."
      )
    } finally {
      setSubmitting(false)
    }
  }

  // Check if the form is invalid
  function isFormInvalid() {
    return !(
      username.trim() &&
      password &&
      password === passwordConf
    )
  }

  return (
    <main className="auth-page">
      <h1 className="auth-title">Create Account</h1>

      {error && (
        <p className="error-message">{error}</p>
      )}

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-field">
          <label htmlFor="username">Username</label>

          <input
            type="text"
            id="username"
            value={username}
            name="username"
            onChange={handleChange}
            placeholder="Choose a username"
            required
          />
        </div>

        <div className="auth-field">
          <label htmlFor="password">Password</label>

          <input
            type="password"
            id="password"
            value={password}
            name="password"
            onChange={handleChange}
            placeholder="Create a password"
            required
          />
        </div>

        <div className="auth-field">
          <label htmlFor="confirm">Confirm Password</label>

          <input
            type="password"
            id="confirm"
            value={passwordConf}
            name="passwordConf"
            onChange={handleChange}
            placeholder="Confirm your password"
            required
          />
        </div>

        <div className="auth-field">
          <label htmlFor="phone">Phone Number</label>

          <input
            type="phone"
            id="phone"
            value={phone}
            name="phone"
            onChange={handleChange}
            placeholder="Your phone number"
            required
          />
        </div>

        <div className="auth-actions">
          <button
            type="submit"
            className="auth-submit"
            disabled={isFormInvalid() || submitting}
          >
            {submitting ? "Creating Account..." : "Sign Up"}
          </button>

          <button
            type="button"
            className="auth-cancel"
            onClick={() => navigate("/")}
          >
            Cancel
          </button>
        </div>
      </form>
    </main>
  )
}

export default Signup
