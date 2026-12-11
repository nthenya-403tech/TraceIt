import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function MyClaims() {
  const [claims, setClaims] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchClaims = async () => {
      const token = localStorage.getItem('accessToken')

      if (!token) {
        navigate('/login')
        return
      }

      try {
        const response = await fetch(
          'http://127.0.0.1:8000/api/claims/',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const data = await response.json()

        if (response.ok) {
          setClaims(Array.isArray(data) ? data : data.results || [])
        } else {
          console.error('Could not fetch claims:', data)
        }
      } catch (error) {
        console.error('Error fetching claims:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchClaims()
  }, [navigate])

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">My Claims</h2>

      {loading ? (
        <p className="text-center">Loading your claims...</p>
      ) : claims.length === 0 ? (
        <div className="text-center">
          <p>You haven't submitted any claims yet.</p>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/items')}
          >
            Browse Items
          </button>
        </div>
      ) : (
        <div className="row">
          {claims.map((claim) => (
            <div className="col-md-6 mb-4" key={claim.id}>
              <div className="card shadow h-100">
                <div className="card-body">
                  <h5 className="card-title">
                    Claim #{claim.id}
                  </h5>

                  <p>
                    <strong>Item ID:</strong> {claim.item}
                  </p>

                  <p>
                    <strong>Explanation:</strong> {claim.explanation}
                  </p>

                  <p>
                    <strong>Status:</strong>{' '}
                    <span className={`badge ${
                      claim.status === 'APPROVED'
                        ? 'bg-success'
                        : claim.status === 'REJECTED'
                        ? 'bg-danger'
                        : 'bg-warning text-dark'
                    }`}>
                      {claim.status}
                    </span>
                  </p>

                  <p>
                    <strong>Date submitted:</strong>{' '}
                    {claim.created_at
                      ? new Date(claim.created_at).toLocaleDateString()
                      : 'Not available'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyClaims