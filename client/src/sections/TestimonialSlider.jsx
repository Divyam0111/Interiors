import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TestimonialSlider = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/testimonials');
        setTestimonials(res.data);
      } catch (err) {
        console.error('Error fetching testimonials:', err);
      }
    };
    fetchTestimonials();
  }, []);

  useEffect(() => {
    if (testimonials.length === 0) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials]);

  if (testimonials.length === 0) return null;

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Client Stories</p>
          <h2 className="section-title">Words That<br /><em>Move Us</em></h2>
        </div>
        <div className="testimonials-slider">
          {testimonials.map((t, i) => (
            <div className={`testimonial-card ${current === i ? 'active' : ''}`} key={t._id || i}>
              <div className="testimonial-quote">"</div>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author">
                <div className="author-avatar">{t.avatar}</div>
                <div className="author-info">
                  <strong>{t.author}</strong>
                  <span>{t.info}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="testimonial-controls">
          <button className="t-btn" onClick={() => setCurrent((current - 1 + testimonials.length) % testimonials.length)}>←</button>
          <div className="t-dots">
            {testimonials.map((_, i) => (
              <span 
                key={i} 
                className={`t-dot ${current === i ? 'active' : ''}`}
                onClick={() => setCurrent(i)}
              ></span>
            ))}
          </div>
          <button className="t-btn" onClick={() => setCurrent((current + 1) % testimonials.length)}>→</button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;
