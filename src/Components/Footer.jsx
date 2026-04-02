// Components/Footer.js
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-left">
        <h2>My PopUp Website</h2>
        <p>Creative Popups for your Website</p>
      </div>
      
      <div className="footer-center">
        <p>© 2026 Vaishnavi Kumbhar. All Rights Reserved.</p>
      </div>

      <div className="footer-right">
        <a href="https://github.com/vaishnavi-khumbhar" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faGithub} /> GitHub
        </a>
        <a href="https://www.linkedin.com/in/vaishnavi-khumbhar/" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faLinkedin} /> LinkedIn
        </a>
      </div>
    </footer>
  );
};

export default Footer;