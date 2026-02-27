import { Link } from 'react-router-dom'
import { ROUTES } from '../constants'

export default function Home() {
  return (
    <div className="home">
      <h1>Welcome</h1>
      <p>Browse our product catalog.</p>
      <Link to={ROUTES.PRODUCTS} className="link">View Products</Link>
    </div>
  )
}
