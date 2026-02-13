import { Link } from 'react-router-dom'

const products = [
  { id: 101, name: 'Router Starter Kit' },
  { id: 102, name: 'Dynamic Params Pack' },
  { id: 103, name: 'Protected Route Shield' },
]

export default function Products() {
  return (
    <section>
      <h2>Products</h2>
      <p>Select a product to test dynamic routing using <strong>/products/:id</strong>.</p>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <Link to={`/products/${product.id}`}>{product.name}</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
