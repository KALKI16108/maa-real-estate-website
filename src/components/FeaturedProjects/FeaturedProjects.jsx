import { useState } from 'react';
import './FeaturedProjects.css';

const projects = [
  {
    id: 1,
    title: 'The Platinum Tower',
    location: 'Malad East, Mumbai',
    price: '₹2.5 - 3.2 Cr',
    builder: 'Skyline Luxury Group',
    status: 'Ready to Move',
    image: '/project-1.png',
    type: '3 BHK Premium'
  },
  {
    id: 2,
    title: 'Aura Heights',
    location: 'Andheri West, Mumbai',
    price: '₹3.8 - 5.0 Cr',
    builder: 'Lodha Group (Partner)',
    status: 'Under Construction',
    image: '/project-2.png',
    type: '4 BHK Penthouse'
  },
  {
    id: 3,
    title: 'Sea Crest Residences',
    location: 'Worli Sea Face, Mumbai',
    price: '₹4.5+ Cr',
    builder: 'Oceanic Developers',
    status: 'Ready to Move',
    image: '/project-3.png',
    type: '3 & 4 BHK'
  }
];

const FeaturedProjects = () => {
  const [filter, setFilter] = useState('All');

  const filteredProjects = projects.filter(project => {
    if (filter === 'All') return true;
    if (filter === 'Ready') return project.status === 'Ready to Move';
    if (filter === 'Under Construction') return project.status === 'Under Construction';
    return true;
  });

  return (
    <section id="projects" className="section projects-section bg-white">
      <div className="container">
        <h2 className="section-title">Exclusive <span>Luxury Projects</span></h2>
        <p className="section-subtitle">
          Curated selection of Mumbai's most prestigious residences, handpicked for elite buyers.
        </p>

        <div className="filter-container">
          <button 
            className={`filter-btn ${filter === 'All' ? 'active' : ''}`}
            onClick={() => setFilter('All')}
          >
            All Inventory
          </button>
          <button 
            className={`filter-btn ${filter === 'Ready' ? 'active' : ''}`}
            onClick={() => setFilter('Ready')}
          >
            Ready to Move
          </button>
          <button 
            className={`filter-btn ${filter === 'Under Construction' ? 'active' : ''}`}
            onClick={() => setFilter('Under Construction')}
          >
            Under Construction
          </button>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div className={`project-card delay-${(index + 1) * 100}`} key={project.id}>
              <div className="project-image-wrapper">
                <img src={project.image} alt={project.title} className="project-image" />
                <div className="project-status">{project.status}</div>
                <div className="project-type">{project.type}</div>
              </div>
              <div className="project-details">
                <div className="project-builder text-gold">{project.builder}</div>
                <h3 className="project-title">{project.title}</h3>
                <div className="project-info">
                  <div className="info-item">
                    <span className="icon">📍</span>
                    <span>{project.location}</span>
                  </div>
                  <div className="info-price">
                    <span>{project.price}</span>
                  </div>
                </div>
                <a href="#contact" className="btn btn-outline w-100 mt-4">Enquire Now</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
