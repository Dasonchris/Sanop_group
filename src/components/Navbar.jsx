import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';
import './Navbar.css';

export default function Navbar() {
  const { user, signOut } = useContext(AuthContext);

  return (
    <header className="main-header main-header--three sticky-header sticky-header--one-page">
      <div className="main-header__inner">
        <div className="main-header__logo">
          <Link to="/">
            <img src="assets/images/sanop.png" alt="SANOP GROUP" width="99" />
          </Link>
        </div>
        <nav className="main-header__nav main-menu" id="Home">
          <ul className="main-menu__list one-page-scroll-menu">
            <li className="scrollToLink">
              <Link to="/">Home</Link>
            </li>
            <li className="scrollToLink">
              <Link to="/about">About Us</Link>
            </li>
            <li className="dropdown">
              <span>Our Ecosystem</span>
              <ul>
                <li>
                  <Link to="/organics">Sanop Organic Harvest</Link>
                </li>
                <li>
                  <Link to="/beauty">Sanop Beauty</Link>
                </li>
                <li>
                  <Link to="/living">Sanop Regenerative Living</Link>
                </li>
              </ul>
            </li>
            <li className="scrollToLink">
              <Link to="/news">News</Link>
            </li>
            <li className="scrollToLink">
              <Link to="/shop">Online Shop</Link>
            </li>
            <li className="scrollToLink">
              <Link to="/contact">Contact</Link>
            </li>
            <li className="scrollToLink">
              <Link to="/admin">Admin Dashboard</Link>
            </li>
          </ul>
        </nav>
        <div className="main-header__right">
          <div className="mobile-nav__btn mobile-nav__toggler">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <Link to="/contact" className="main-header__search">
            <i className="icon-magnifying-glass" aria-hidden="true"></i>
            <span className="sr-only">Search</span>
          </Link>
          <Link to="/contact" className="main-header__cart">
            <i className="icon-shopping-cart" aria-hidden="true"></i>
            <span className="main-header__cart__count">02</span>
            <span className="sr-only">Cart</span>
          </Link>
          {user ? (
            <button
              type="button"
              className="alefox-btn"
              className="alefox-btn logout"
              onClick={signOut}
            >
              Logout
            </button>
          ) : (
            <Link to="/admin/login" className="alefox-btn" >
              Admin Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
