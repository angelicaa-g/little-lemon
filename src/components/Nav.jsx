import { NavLink } from "react-router-dom";
function Nav() {
  return (
    
<nav aria-label="Main navigation">
 <NavLink to="/" className="wordmark">
  little lemon.
</NavLink>
  <NavLink to="/">Home</NavLink>
  <NavLink to="/about">About</NavLink>
  <NavLink to="/menu">Menu</NavLink>
  <NavLink to="/reservations">Reservations</NavLink>
  <NavLink to="/order">Order Online</NavLink>
</nav>
  );
}

export default Nav;
