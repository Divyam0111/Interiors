import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#" className="nav-logo">Lumière <span>Interiors</span></a>
          <p>Designing spaces that breathe, inspire, and endure. Based in Mumbai, working worldwide.</p>
          <div className="social-links">
            <a href="#" aria-label="Instagram" className="social-link">
              <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="5" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
            </a>
            <a href="#" aria-label="Pinterest" className="social-link">
              <svg viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.19-.77 1.27-5.38 1.27-5.38s-.32-.65-.32-1.6c0-1.5.87-2.62 1.95-2.62.92 0 1.37.69 1.37 1.52 0 .93-.59 2.32-.9 3.61-.26 1.08.54 1.96 1.6 1.96 1.92 0 3.2-2.48 3.2-5.41 0-2.23-1.51-3.79-3.67-3.79-2.5 0-3.97 1.87-3.97 3.81 0 .75.29 1.57.65 2.01.07.09.08.17.06.26-.07.27-.22.86-.25.98-.04.16-.13.19-.3.12-1.12-.52-1.82-2.16-1.82-3.47 0-2.82 2.05-5.41 5.91-5.41 3.1 0 5.51 2.21 5.51 5.16 0 3.08-1.94 5.56-4.63 5.56-.9 0-1.75-.47-2.04-1.02l-.56 2.07c-.2.77-.74 1.73-1.1 2.32.83.26 1.7.4 2.61.4 5.52 0 10-4.48 10-10S17.52 2 12 2z" fill="currentColor"/></svg>
            </a>
            <a href="#" aria-label="LinkedIn" className="social-link">
              <svg viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="3" stroke="currentColor" stroke-width="2"/><path d="M7 10v7M7 7v.01M12 17v-4c0-1.1.9-2 2-2s2 .9 2 2v4M12 10v7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Studio</h4>
          <ul>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#blog">Journal</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href="#services">Interior Design</a></li>
            <li><a href="#services">Renovation</a></li>
            <li><a href="#services">Consultation</a></li>
            <li><a href="#services">Furniture Curation</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="mailto:hello@lumiereinteriors.in">hello@lumiereinteriors.in</a></li>
            <li><a href="tel:+919820000000">+91 98200 00000</a></li>
            <li>Studio 14, Bandra West<br/>Mumbai, 400050</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 Lumière Interiors. All rights reserved.</p>
        <p>Crafted with intention &amp; elegance.</p>
      </div>
    </footer>
  );
};

export default Footer;
