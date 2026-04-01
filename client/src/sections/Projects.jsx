import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/projects');
        setProjects(res.data);
      } catch (err) {
        console.error('Error fetching projects:', err);
      }
    };
    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(p => filter === 'all' || p.category === filter);

  return (
    <section className="projects" id="projects">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Featured Work</p>
          <h2 className="section-title">Spaces We've <em>Transformed</em></h2>
        </div>

        <div className="filter-tabs">
          {['all', 'living', 'bedroom', 'office', 'luxury'].map(f => (
            <button 
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`} 
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((p, i) => (
            <div 
              className={`project-card ${p.isWide ? 'project-card--wide' : ''} reveal-up visible`} 
              key={p._id || i}
            >
              <div className="project-img-wrap">
                <img src={p.image} alt={p.title} loading="lazy" />
                <div className="project-overlay">
                  <span className="project-tag">{p.category}</span>
                  <h3>{p.title}</h3>
                  <p>{p.location}</p>
                  <button className="project-view">View Project →</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
