import { Link, NavLink } from 'react-router-dom'

export const Header = () => {
  return (
    <header>
      <Link to="/">Monster</Link>

      <nav>
        <NavLink to="/" end>Forside</NavLink>
        <NavLink to="/favoritter">Favoritter</NavLink>
        <NavLink to="/opret-produkt">Opret produkt</NavLink>
        <NavLink to="/skift-password">Skift password</NavLink>
        <NavLink to="/login">Login</NavLink>
        <NavLink to="/opret-bruger">Opret bruger</NavLink>
      </nav>
    </header>
  )
}