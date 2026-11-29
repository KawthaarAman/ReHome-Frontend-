import { useState } from "react"
import { useNavigate } from "react-router"

import { signIn } from "../../services/authService"
import { useAuth } from "../../context/AuthContext"

function SignInForm() {
  const { setUser } = useAuth()
  const navigate = useNavigate()

  const [error, setError] = useState("")

  const [formData, setFormData] = useState({
    username: "",
    password: ""
  })

  // Handle input changes
  function handleChange(event) {
    setError("")
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    })
  }

  // Handle sign in
  async function handleSubmit(event) {
    event.preventDefault()
    setError("")

    try {
      const signedInUser = await signIn(formData)

      setUser(signedInUser)
      navigate("/dashboard")
    } catch (err) {
      console.log("Sign in error:", err)
      setError(
        err?.response?.data?.message || "Failed to sign in. Please try again."
      )
    }
  }

  return (
    <main className="auth-page">
      <h1 className="auth-title">Welcome Back!</h1>

      <p className="error-message">
        {error}
      </p>

      <form
        className="auth-form"
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <div className="auth-field">
          <label htmlFor="username">Username</label>

          <input
            type="text"
            autoComplete="off"
            id="username"
            value={formData.username}
            name="username"
            onChange={handleChange}
            placeholder="Enter your username"
            required
          />
        </div>

        <div className="auth-field">
          <label htmlFor="password">Password</label>

          <input
            type="password"
            autoComplete="off"
            id="password"
            value={formData.password}
            name="password"
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />
        </div>

        <div className="auth-actions">
          <button type="submit" className="auth-submit">
            Sign In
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

export default SignInForm
