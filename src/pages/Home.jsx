import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  return (
    <section>
      <h2>Home</h2>
      <p>Experiment 3: Routing in SPA using React Router DOM v6.</p>
      <button type="button" onClick={() => navigate('/products/101')}>
        View Product 101 (Programmatic Navigation)
      </button>
    </section>
  )
}
