import React from 'react';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrap reveal-left visible">
            <img src="assets/images/about_image.jpg" alt="Our design studio" loading="lazy" />
            <div className="about-badge">
              <span className="badge-num">12+</span>
              <span className="badge-label">Years of Craft</span>
            </div>
          </div>
          <div className="about-content reveal-right visible">
            <p className="section-eyebrow">Our Story</p>
            <h2 className="section-title">Where Function<br /><em>Meets Beauty</em></h2>
            <p className="about-body">At Lumière Interiors, we believe a home is the most personal canvas. We don't just design rooms — we curate experiences. Every texture, every light, every corner is considered with intention, patience, and artistry.</p>
            <p className="about-body">Our studio brings together architects, stylists, and storytellers to create spaces that feel as alive as the people who inhabit them.</p>
            <div className="about-stats">
              <div className="stat">
                <span className="stat-num">240+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat">
                <span className="stat-num">18</span>
                <span className="stat-label">Design Awards</span>
              </div>
              <div className="stat">
                <span className="stat-num">98%</span>
                <span className="stat-label">Client Delight</span>
              </div>
            </div>
            <a href="#contact" className="btn btn-primary">Work With Us</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
