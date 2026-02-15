import React from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h3 className="footer-logo">Wycherley</h3>
              <p className="footer-tagline">International School</p>
              <p>The first school in Sri Lanka to follow the Cambridge Curriculum. Providing quality education for over 40 years.</p>
              <div className="footer-social">
                <a href="#" className="social-link"><FaFacebookF /></a>
                <a href="#" className="social-link"><FaTwitter /></a>
                <a href="#" className="social-link"><FaLinkedinIn /></a>
                <a href="#" className="social-link"><FaInstagram /></a>
              </div>
            </div>

            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li><a href="#about">About Us</a></li>
                <li><a href="#cambridge">Cambridge Education</a></li>
                <li><a href="#admissions">Admissions</a></li>
                <li><a href="#facilities">Facilities</a></li>
                <li><a href="#contact">Contact Us</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Academics</h4>
              <ul className="footer-links">
                <li><a href="#pathway">School Pathway</a></li>
                <li><a href="#elementary">Elementary School</a></li>
                <li><a href="#primary">Primary School</a></li>
                <li><a href="#junior">Junior School</a></li>
                <li><a href="#senior">Senior School</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Contact Info</h4>
              <ul className="footer-contact">
                <li>
                  <FaMapMarkerAlt />
                  <span>232, Bauddhaloka Mawatha<br/>Colombo 7, Sri Lanka</span>
                </li>
                <li>
                  <FaPhone />
                  <span>+94 77 773 0730</span>
                </li>
                <li>
                  <FaEnvelope />
                  <span>admissions@wis.lk</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>&copy; 2024 Wycherley International School. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
