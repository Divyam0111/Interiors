import React from 'react';

const servicesSet = [
  {
    title: "Interior Design",
    desc: "Full-scope design services from concept to completion. Residential, commercial, and hospitality spaces crafted with intention.",
    icon: <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="8" width="40" height="32" rx="3" stroke="currentColor" stroke-width="2"/><path d="M4 16h40" stroke="currentColor" stroke-width="2"/><path d="M16 16v24" stroke="currentColor" stroke-width="2"/></svg>
  },
  {
    title: "Renovation & Build",
    desc: "We manage end-to-end renovations — structural changes, material sourcing, and interior finishing with precision and care.",
    icon: <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 42L24 8l18 34H6z" stroke="currentColor" stroke-width="2"/><path d="M17 42V28h14v14" stroke="currentColor" stroke-width="2"/></svg>
  },
  {
    title: "Design Consultation",
    desc: "A focused 2-hour session where our lead designer helps you unlock the potential of your existing space with actionable guidance.",
    icon: <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="18" stroke="currentColor" stroke-width="2"/><path d="M24 14v10l7 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
  },
  {
    title: "Furniture Curation",
    desc: "Bespoke and sourced furniture selection — we curate pieces that complement your space with the perfect balance of form and comfort.",
    icon: <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="14" height="14" rx="2" stroke="currentColor" stroke-width="2"/><rect x="26" y="8" width="14" height="14" rx="2" stroke="currentColor" stroke-width="2"/><rect x="8" y="26" width="14" height="14" rx="2" stroke="currentColor" stroke-width="2"/><rect x="26" y="26" width="14" height="14" rx="2" stroke="currentColor" stroke-width="2"/></svg>
  },
  {
    title: "Personal Styling",
    desc: "Art, décor, textiles and lighting — the finishing details that make a room feel uniquely yours, curated to your lifestyle.",
    icon: <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="20" r="10" stroke="currentColor" stroke-width="2"/><path d="M8 42c0-8.837 7.163-14 16-14s16 5.163 16 14" stroke="currentColor" stroke-width="2"/></svg>
  },
  {
    title: "Smart Home Integration",
    desc: "Seamlessly weave smart lighting, climate, and automation into your design for a living experience that responds to you.",
    icon: <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 38V20l14-12 14 12v18H10z" stroke="currentColor" stroke-width="2"/><rect x="18" y="28" width="12" height="10" stroke="currentColor" stroke-width="2"/></svg>
  }
];

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">What We Do</p>
          <h2 className="section-title">Our <em>Expertise</em></h2>
        </div>
        <div className="services-grid">
          {servicesSet.map((s, i) => (
            <div className="service-card reveal-up visible" key={i}>
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <a href="#contact" className="service-link">Explore →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
