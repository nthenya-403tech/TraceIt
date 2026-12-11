import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/accounts/login/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: username,
            password: password,
          }),
        }
      )

      const data = await response.json()

      if (response.ok) {
        localStorage.setItem('accessToken', data.access)

        alert('Login successful! Welcome to TraceIt.')

        navigate('/home')
      } else {
        alert('Login failed. Please check your credentials.')
        console.log(data)
      }

    } catch (error) {
      console.error('Login error:', error)
      alert('Could not connect to the server.')
    }
  }

  return (
    <div className="container my-5">
      <div
        className="card shadow p-4 mx-auto"
        style={{ maxWidth: '450px' }}
      >
        <h3 className="text-center mb-4">Student Login</h3>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>
        <p className="text-center mt-3">
        Don't have an account?{' '}
        <Link to="/register">Create Account</Link>
        </p>
      </div>
    </div>
  )
}

export default Login