import React, { useState } from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaPhone, FaEnvelope, FaBars, FaTimes } from 'react-icons/fa';
import './Header.css';

const Header = ({ scrolled }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container">
          <div className="top-bar-content">
            <div className="top-bar-left">
              <a href="tel:+94777730730" className="top-bar-link">
                <FaPhone /> +94 77 773 0730
              </a>
              <a href="mailto:admissions@wis.lk" className="top-bar-link">
                <FaEnvelope /> admissions@wis.lk
              </a>
            </div>
            <div className="top-bar-right">
              <a href="#" className="social-icon"><FaFacebookF /></a>
              <a href="#" className="social-icon"><FaTwitter /></a>
              <a href="#" className="social-icon"><FaLinkedinIn /></a>
              <a href="#" className="social-icon"><FaInstagram /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <h1>Wycherley</h1>
              <span>International School</span>
            </div>

            <nav className={`nav ${menuOpen ? 'active' : ''}`}>
              <ul className="nav-list">
                <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
                <li className="dropdown">
                  <a href="#academics">Academics</a>
                  <ul className="dropdown-menu">
                    <li><a href="#pathway">School Pathway</a></li>
                    <li><a href="#cambridge">Cambridge Education</a></li>
                  </ul>
                </li>
                <li className="dropdown">
                  <a href="#school">The School</a>
                  <ul className="dropdown-menu">
                    <li><a href="#history">History</a></li>
                    <li><a href="#facilities">Facilities</a></li>
                    <li><a href="#activities">Activities</a></li>
                  </ul>
                </li>
                <li><a href="#admissions" onClick={() => setMenuOpen(false)}>Admissions</a></li>
                <li><a href="#branches" onClick={() => setMenuOpen(false)}>Branches</a></li>
                <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
              </ul>
              <button className="btn btn-secondary nav-btn">Apply Now</button>
            </nav>

            <button className="menu-toggle" onClick={toggleMenu}>
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
