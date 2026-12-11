import { useState, useEffect } from 'react'

function BrowseItems() {
  const [items, setItems] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('ALL')
  const [selectedStatus, setSelectedStatus] = useState('ALL')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(
          'http://127.0.0.1:8000/api/items/'
        )

        const data = await response.json()

        if (response.ok) {
          setItems(data)
        } else {
          console.error('Could not fetch items:', data)
        }
      } catch (error) {
        console.error('Error fetching items:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchItems()
  }, [])

  const handleClaim = async (itemId) => {
    const explanation = prompt(
      'Please explain why you believe this item belongs to you:'
    )

    if (!explanation || !explanation.trim()) {
      alert('Please provide an explanation for your claim.')
      return
    }

    const token = localStorage.getItem('accessToken')

    if (!token) {
      alert('Please log in before claiming an item.')
      return
    }

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/claims/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            item: itemId,
            explanation: explanation,
          }),
        }
      )

      const data = await response.json()

      if (response.ok) {
        alert('Your claim has been submitted successfully!')
        console.log('Claim submitted:', data)
      } else {
        console.log('Claim error:', data)
        alert('Claim submission failed. Check the console.')
      }
    } catch (error) {
      console.error('Claim error:', error)
      alert('Could not connect to the server.')
    }
  }

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedCategory === 'ALL' || item.category === selectedCategory) &&
    (selectedStatus === 'ALL' || item.status === selectedStatus)
  )

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Recently Reported Items</h2>

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search for an item..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select
        className="form-select mb-4"
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="ALL">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Documents">Documents</option>
        <option value="Accessories">Accessories</option>
        <option value="Books">Books</option>
        <option value="Other">Other</option>
      </select>

      <select
        className="form-select mb-4"
        value={selectedStatus}
        onChange={(e) => setSelectedStatus(e.target.value)}
      >
        <option value="ALL">All Items</option>
        <option value="LOST">Lost Items</option>
        <option value="FOUND">Found Items</option>
      </select>

      {loading ? (
        <p className="text-center">Loading items...</p>
      ) : filteredItems.length === 0 ? (
        <p className="text-center">No items found.</p>
      ) : (
        <div className="row">
          <p>Total items: {filteredItems.length}</p>

          {filteredItems.map((item) => (
            <div className="col-md-4 mb-4" key={item.id}>
              <div className="card shadow h-100">

                {item.image && (
                  <img
                    src={
                      item.image.startsWith('http')
                        ? item.image
                        : `http://127.0.0.1:8000${item.image}`
                    }
                    className="card-img-top"
                    alt={item.title}
                    style={{
                      height: '220px',
                      objectFit: 'cover',
                    }}
                  />
                )}

                <div className="card-body">
                  <h5 className="card-title">{item.title}</h5>

                  <p>{item.description}</p>
                  <p><strong>Category:</strong> {item.category}</p>
                  <p><strong>Location:</strong> {item.location}</p>
                  <p><strong>Date:</strong> {item.date_lost_found}</p>

                  <span className="badge bg-primary">
                    {item.status}
                  </span>
                  <button className="btn btn-success mt-3" onClick={() => handleClaim(item.id)}>Claim Item</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default BrowseItems