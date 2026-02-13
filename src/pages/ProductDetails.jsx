import { useParams } from 'react-router-dom'

export default function ProductDetails() {
  const { id } = useParams()

  return (
    <section>
      <h2>Product Details</h2>
      <p>Dynamic Product ID: <strong>{id}</strong></p>
    </section>
  )
}
