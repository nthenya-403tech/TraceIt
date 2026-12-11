import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Register() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    password2: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleRegister = async (e) => {
    e.preventDefault()

    if (formData.password !== formData.password2) {
      alert('Passwords do not match.')
      return
    }

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/accounts/register/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: formData.username,
            email: formData.email,
            password: formData.password,
          }),
        }
      )

      const data = await response.json()

      if (response.ok) {
        alert('Registration successful! Please log in.')
        navigate('/login')
      } else {
        console.log(data)
        alert('Registration failed. Please check your details.')
      }
    } catch (error) {
      console.error(error)
      alert('Could not connect to the server.')
    }
  }

  return (
    <div className="container my-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: '450px' }}>
        <h3 className="text-center mb-4">Create Your Account</h3>

        <form onSubmit={handleRegister}>
          <input
            className="form-control mb-3"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            className="form-control mb-3"
            name="email"
            placeholder="Email address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            className="form-control mb-3"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            className="form-control mb-3"
            name="password2"
            placeholder="Confirm password"
            value={formData.password2}
            onChange={handleChange}
            required
          />

          <button className="btn btn-primary w-100" type="submit">
            Register
          </button>
        </form>

        <p className="text-center mt-3">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Register