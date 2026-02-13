import { useLocation, useNavigate } from 'react-router-dom'

export default function Login({ onLogin }) {
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from || '/dashboard'

  const handleLogin = () => {
    onLogin()
    navigate(redirectTo, { replace: true })
  }

  return (
    <section>
      <h2>Login</h2>
      <p>Click the button to simulate authentication and navigate programmatically.</p>
      <button type="button" onClick={handleLogin}>
        Login and Continue
      </button>
    </section>
  )
}
