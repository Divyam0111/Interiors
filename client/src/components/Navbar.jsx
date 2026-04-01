import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <a href="#" className="nav-logo">Lumière <span>Interiors</span></a>
      <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
        <li><a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a></li>
        <li><a href="#about" onClick={() => setIsMenuOpen(false)}>About</a></li>
        <li><a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a></li>
        <li><a href="#experience" onClick={() => setIsMenuOpen(false)}>Experience</a></li>
        <li><a href="#blog" onClick={() => setIsMenuOpen(false)}>Journal</a></li>
      </ul>
      <a href="#contact" className="nav-cta">Get in Touch</a>
      <button 
        className={`nav-hamburger ${isMenuOpen ? 'open' : ''}`} 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Menu"
      >
        <span></span><span></span><span></span>
      </button>
    </nav>
  );
};

export default Navbar;
