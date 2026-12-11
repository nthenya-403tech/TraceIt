import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark px-4">
        <Link className="navbar-brand" to="/home">TraceIt</Link>

        <div className="ms-auto">
          <Link to="/home" className="btn btn-outline-light me-2">Home</Link>
          <Link to="/items" className="btn btn-outline-light me-2">Browse Items</Link>
          <Link to="/my-claims" className="btn btn-outline-light me-2">My Claims</Link>
          <Link to="/notifications" className="btn btn-outline-light me-2">Notifications</Link>
          <Link to="/login" className="btn btn-light">Logout</Link>
        </div>
      </nav>

      <section className="hero-section text-center">
        <h1 className="hero-title">Lost Something? Found Something?</h1>
        <p className="lead mt-3">TraceIt will help you reconnect with your lost belongings around campus.</p>

        <div className="mt-4">
          <Link to="/report-lost" className="btn btn-primary btn-lg me-2">Report Lost Item</Link>
          <Link to="/report-found" className="btn btn-outline-primary btn-lg">Report Found Item</Link>
        </div>
      </section>
    </div>
  )
}

export default Home