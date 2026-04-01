import React, { useState, useRef } from 'react';

const BeforeAfterSlider = () => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef(null);

  const handleMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(pct);
  };

  const handleMouseMove = (e) => {
    if (e.buttons === 1) handleMove(e);
  };

  const handleTouchMove = (e) => {
    handleMove(e);
  };

  return (
    <section className="before-after" id="beforeAfter">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Transformations</p>
          <h2 className="section-title">Before &amp; <em>After</em></h2>
          <p className="ba-sub">Drag the slider to reveal the transformation.</p>
        </div>
        <div 
          className="ba-wrapper reveal-up visible" 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
        >
          <div className="ba-before">
            <img src="assets/images/project_office.jpg" alt="Before" loading="lazy" />
            <span className="ba-label">Before</span>
          </div>
          <div className="ba-after" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
            <img src="assets/images/project_living_room.jpg" alt="After" loading="lazy" />
            <span className="ba-label">After</span>
          </div>
          <div className="ba-handle" style={{ left: `${position}%` }}>
            <div className="ba-handle-circle">
              <svg viewBox="0 0 24 24" fill="none"><path d="M8 12H16M8 12L5 9M8 12L5 15M16 12L19 9M16 12L19 15" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round"/></svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSlider;
