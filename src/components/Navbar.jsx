import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-name">InvoiceFlow</span>
      </div>
      <div className="navbar-links">
        <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
          Dashboard
        </Link>
        <Link to="/invoices" className={`nav-link ${isActive('/invoices') ? 'active' : ''}`}>
          Invoices
        </Link>
        <Link to="/clients/add" className={`nav-link ${isActive('/clients/add') ? 'active' : ''}`}>
          Add Client
        </Link>
      </div>
    </nav>
  );
}
