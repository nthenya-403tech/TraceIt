import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchNotifications = async () => {
      const token = localStorage.getItem('accessToken')

      if (!token) {
        navigate('/login')
        return
      }

      try {
        const response = await fetch(
          'http://127.0.0.1:8000/api/notifications/',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const data = await response.json()
        console.log('Notifications received:', data)

        if (response.ok) {
          setNotifications(
            Array.isArray(data) ? data : data.results || []
          )
        } else {
          console.error('Notification error:', data)
        }
      } catch (error) {
        console.error('Could not fetch notifications:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchNotifications()
  }, [navigate])

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">My Notifications</h2>

      {loading ? (
        <p className="text-center">Loading notifications...</p>
      ) : notifications.length === 0 ? (
        <p className="text-center">
          You don't have any notifications yet.
        </p>
      ) : (
        <div className="row">
          {notifications.map((notification) => (
            <div className="col-md-8 mx-auto mb-3" key={notification.id}>
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5>{notification.notification_type.replaceAll('_', ' ')}</h5>

                  <p>{notification.message}</p>

                  <span className={`badge ${
                    notification.is_read ? 'bg-secondary' : 'bg-success'
                  }`}>
                    {notification.is_read ? 'Read' : 'Unread'}
                  </span>

                  <p className="text-muted mt-2 mb-0">
                    {new Date(notification.created_at).toLocaleString()}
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

export default Notifications