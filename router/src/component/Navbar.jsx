import { Link, Outlet } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
  <>
  <div>
    <nav className="navbar">
      <h2 className="logo">Main Router Hoon</h2>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/About">About</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/College">College</Link></li>
        <li><Link to="/user">User</Link></li>
      </ul>
    </nav>
</div>
<Outlet />
</>
  );
}

export default Navbar;
