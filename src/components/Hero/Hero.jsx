import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      
      <div className="container hero-content">
        <div className="hero-text-block">
          <span className="hero-tag">MAHA RERA Registered Consultant</span>
          <h1 className="hero-title">
            Luxury Properties in <br/>
            Mumbai for Elite Buyers
          </h1>
          <p className="hero-subtitle">
            Curated ₹2–5 Crore residences in Malad East and across Mumbai. 
            Experience uncompromising luxury.
          </p>
          
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">Get Exclusive Property List</a>
            <a href="#contact" className="btn btn-outline">Consult Our Experts</a>
          </div>
        </div>
        
        <div className="hero-stats glass-panel-dark">
          <div className="stat-item">
            <h3 className="stat-value text-gold">15+</h3>
            <p className="stat-label">Years Experience</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <h3 className="stat-value text-gold">200+</h3>
            <p className="stat-label">Happy Families</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <h3 className="stat-value text-gold">₹2-5<span style={{fontSize: '1rem'}}>Cr</span></h3>
            <p className="stat-label">Ticket Size</p>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <span className="mouse">
          <span className="wheel"></span>
        </span>
      </div>
    </section>
  );
};

export default Hero;
