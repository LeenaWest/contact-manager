import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/add-contact">Add Contact</Link></li>
        <li><Link to="/contacts">Contact List</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;

