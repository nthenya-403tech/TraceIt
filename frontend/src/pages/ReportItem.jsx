import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function ReportItem() {
  const location = useLocation()
  const navigate = useNavigate()

  const selectedForm = location.pathname.includes('report-lost')
    ? 'LOST'
    : 'FOUND'

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    date_lost_found: '',
    image: null,
  })

  const handleChange = (e) => {
    const { name, value, files } = e.target

    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const token = localStorage.getItem('accessToken')

    if (!token) {
      alert('Please log in before submitting a report.')
      navigate('/login')
      return
    }

    const reportData = new FormData()

    reportData.append('title', formData.title)
    reportData.append('description', formData.description)
    reportData.append('category', formData.category)
    reportData.append('location', formData.location)
    reportData.append('date_lost_found', formData.date_lost_found)
    reportData.append('status', selectedForm)

    if (formData.image) {
      reportData.append('image', formData.image)
    }

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/items/',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: reportData,
        }
      )

      const data = await response.json()

      if (response.ok) {
        alert('Your report has been submitted successfully!')
        navigate('/items')
      } else {
        console.log(data)
        alert('Report submission failed. Check the console.')
      }
    } catch (error) {
      console.error(error)
      alert('Could not connect to the Django server.')
    }
  }

  return (
    <div className="container my-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: '600px' }}>

        <h3 className="text-center mb-4">
          Report a {selectedForm === 'LOST' ? 'Lost' : 'Found'} Item
        </h3>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Item Name</label>
            <input
              type="text"
              name="title"
              className="form-control"
              placeholder="e.g. HP Laptop"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              name="description"
              className="form-control"
              rows="3"
              placeholder="Describe the item..."
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Category</label>
            <select
              name="category"
              className="form-select"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select category</option>
              <option value="ELECTRONICS">Electronics</option>
              <option value="CLOTHING">Clothing</option>
              <option value="DOCUMENTS">Documents</option>
              <option value="ACCESSORIES">Accessories</option>
              <option value="BOOKS">Books</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Location</label>
            <input
              type="text"
              name="location"
              className="form-control"
              placeholder="Where was it lost or found?"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Date Lost or Found</label>
            <input
              type="date"
              name="date_lost_found"
              className="form-control"
              value={formData.date_lost_found}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Upload Image</label>
            <input
              type="file"
              name="image"
              className="form-control"
              accept="image/*"
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Submit Report
          </button>

        </form>
      </div>
    </div>
  )
}

export default ReportItem