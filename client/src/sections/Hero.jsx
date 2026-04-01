import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.reveal-up', 
        { opacity: 0, y: 48 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: 'power3.out', 
          stagger: 0.18,
          delay: 0.5 
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <div className="hero-bg">
        <video 
          className="hero-video" 
          autoPlay 
          muted 
          loop 
          playsInline 
          poster="assets/images/hero_bg.jpg"
        >
          <source src="assets/videos/7578552-uhd_3840_2160_30fps.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content">
        <p className="hero-eyebrow reveal-up">Est. 2018 · Premium Interiors</p>
        <h1 className="hero-headline reveal-up">Design Your Space,<br /><em>Define Your Life</em></h1>
        <p className="hero-sub reveal-up">We craft breathtaking spaces that speak your language — calm, intentional, and deeply personal.</p>
        <div className="hero-actions reveal-up">
          <a href="#projects" className="btn btn-primary">View Projects</a>
          <a href="#experience" className="btn btn-ghost">Explore Designs</a>
        </div>
      </div>
      <div className="hero-scroll-hint">
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;
