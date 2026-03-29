import React, { useState } from 'react';
import logoImg from '../assets/logo.svg';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <div className="nav-logo">
          <img src={logoImg} alt="Mojo Logo" />
        </div>

        {/* Desktop Links */}
        <div className="nav-links desktop-only">
          <a href="#" className="nav-link active">All destinations</a>
          <a href="#" className="nav-link">About us</a>
          <a href="#" className="nav-link">What is an eSIM</a>
          <a href="#" className="nav-link">FAQ</a>
        </div>

        {/* Desktop Right Controls */}
        <div className="nav-controls desktop-only">
          <div className="search-pill">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="#666666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M21 21L16.65 16.65" stroke="#666666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <input type="text" placeholder="Country or Region" />
          </div>
          <button className="icon-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Account
          </button>
          <button className="icon-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="#222" strokeWidth="2"/>
              <path d="M2 12H22" stroke="#222" strokeWidth="2"/>
              <path d="M12 2C14.5013 4.73835 15.9228 8.29203 16 12C15.9228 15.708 14.5013 19.2616 12 22C9.49872 19.2616 8.07725 15.708 8 12C8.07725 8.29203 9.49872 4.73835 12 2Z" stroke="#222" strokeWidth="2"/>
            </svg>
            Eng
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="hamburger mobile-only" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <div className={`line ${isMenuOpen ? 'open' : ''}`}></div>
          <div className={`line ${isMenuOpen ? 'open' : ''}`}></div>
          <div className={`line ${isMenuOpen ? 'open' : ''}`}></div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
        <a href="#" className="mobile-link">All destinations</a>
        <a href="#" className="mobile-link">About us</a>
        <a href="#" className="mobile-link">What is an eSIM</a>
        <a href="#" className="mobile-link">FAQ</a>
        <a href="#" className="mobile-link">Account</a>
        <a href="#" className="mobile-link">Language: Eng</a>
      </div>
    </nav>
  );
};

export default Navbar;
