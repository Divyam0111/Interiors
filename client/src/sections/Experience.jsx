import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (trackRef.current && wrapperRef.current) {
        gsap.to(trackRef.current, {
          x: () => -(trackRef.current.scrollWidth - wrapperRef.current.clientWidth),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top 80%',
            end: 'bottom top',
            scrub: 1.5,
            invalidateOnRefresh: true,
          }
        });
      }
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="experience" id="experience">
      <div className="experience-header container">
        <p className="section-eyebrow">The Experience</p>
        <h2 className="section-title">A Cinematic<br /><em>Walkthrough</em></h2>
        <p className="experience-sub">Scroll horizontally to journey through some of our most breathtaking spaces.</p>
      </div>
      <div className="h-scroll-wrapper" id="hScrollWrapper" ref={wrapperRef}>
        <div className="h-scroll-track" id="hScrollTrack" ref={trackRef}>
          <div className="h-slide">
            <img src="assets/images/project_living_room.jpg" alt="Living Room Experience" loading="lazy" />
            <div className="h-slide-label"><span>01</span><p>The Serene Villa</p></div>
          </div>
          <div className="h-slide">
            <img src="assets/images/project_luxury.jpg" alt="Luxury Experience" loading="lazy" />
            <div className="h-slide-label"><span>02</span><p>The Penthouse Edition</p></div>
          </div>
          <div className="h-slide">
            <img src="assets/images/project_bedroom.jpg" alt="Bedroom Experience" loading="lazy" />
            <div className="h-slide-label"><span>03</span><p>Azure Dream Suite</p></div>
          </div>
          <div className="h-slide">
            <img src="assets/images/project_office.jpg" alt="Office Experience" loading="lazy" />
            <div className="h-slide-label"><span>04</span><p>Focused Flow Studio</p></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
