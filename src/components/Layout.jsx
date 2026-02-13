import { NavLink, Outlet } from 'react-router-dom'
import Breadcrumbs from './Breadcrumbs'

export default function Layout({ isAuthenticated, onLogout }) {
  const activeClass = ({ isActive }) => (isActive ? 'nav-link active-link' : 'nav-link')

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>23BAI70679.BYTEneuron</h1>
          <p className="subtitle">Experiment 3 • React Router DOM SPA</p>
        </div>
        <nav className="top-nav">
          <NavLink to="/" className={activeClass} end>
            Home
          </NavLink>
          <NavLink to="/about" className={activeClass}>
            About
          </NavLink>
          <NavLink to="/products" className={activeClass}>
            Products
          </NavLink>
          <NavLink to="/contact" className={activeClass}>
            Contact
          </NavLink>
          <NavLink to="/dashboard" className={activeClass}>
            Dashboard
          </NavLink>
          {isAuthenticated ? (
            <button onClick={onLogout} className="nav-link link-button" type="button">
              Logout
            </button>
          ) : (
            <NavLink to="/login" className={activeClass}>
              Login
            </NavLink>
          )}
        </nav>
      </header>

      <Breadcrumbs />

      <main>
        <Outlet />
      </main>
    </div>
  )
}
