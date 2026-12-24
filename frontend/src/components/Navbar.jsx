import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            CF
          </span>
          <span className="brand-text">
            <strong>CampusCare</strong>
            <small>Facility Complaint Portal</small>
          </span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          <NavLink to="/" end onClick={closeMenu}>
            Dashboard
          </NavLink>
          <NavLink to="/submit" onClick={closeMenu}>
            Submit Complaint
          </NavLink>
          <NavLink to="/complaints" onClick={closeMenu}>
            All Complaints
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
