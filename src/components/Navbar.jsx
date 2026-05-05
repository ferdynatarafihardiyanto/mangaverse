import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={styles.navbar}>
      <div className="container" style={styles.navContainer}>
        <div style={styles.logo}>
          <NavLink to="/" style={styles.logoLink}>MangaVerse</NavLink>
        </div>
        <ul style={styles.navLinks}>
          <li>
            <NavLink 
              to="/" 
              style={({ isActive }) => isActive ? { ...styles.link, ...styles.activeLink } : styles.link}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/manga" 
              style={({ isActive }) => isActive ? { ...styles.link, ...styles.activeLink } : styles.link}
            >
              Manga List
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/favorites" 
              style={({ isActive }) => isActive ? { ...styles.link, ...styles.activeLink } : styles.link}
            >
              Favorites
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/about" 
              style={({ isActive }) => isActive ? { ...styles.link, ...styles.activeLink } : styles.link}
            >
              About
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: 'var(--navbar-bg)',
    borderBottom: '1px solid var(--secondary-color)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  navContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '64px',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'var(--primary-color)',
  },
  logoLink: {
    textDecoration: 'none',
  },
  navLinks: {
    display: 'flex',
    listStyle: 'none',
    gap: '1.5rem',
    margin: 0,
    padding: 0,
  },
  link: {
    textDecoration: 'none',
    color: 'var(--text-color)',
    fontWeight: '500',
    transition: 'color 0.2s',
  },
  activeLink: {
    color: 'var(--primary-color)',
  }
};

export default Navbar;
