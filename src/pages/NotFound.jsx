import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section>
      <h2>404 - Page Not Found</h2>
      <p>The page you requested does not exist.</p>
      <Link to="/">Go Back Home</Link>
    </section>
  )
}
