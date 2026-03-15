import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-content">
          <div className="about-image-container">
            {/* Can use a generic professional silhouette or placeholder */}
            <div className="about-image glass-panel">
              <div className="placeholder-portrait">
                <span>SB</span>
              </div>
            </div>
            <div className="about-badge bg-dark text-white">
              MAHA RERA<br/><span className="text-gold">A518000XXXXX</span>
            </div>
          </div>
          
          <div className="about-text">
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Meet <span>Suresh Banka</span>
            </h2>
            <h4 className="about-role">Founder, MAA Real Estate Consultant</h4>
            
            <p className="about-desc">
              With a visionary approach to Mumbai's luxury real estate, Suresh Banka has 
              established MAA Real Estate Consultant as a beacon of trust and exclusivity. 
              Specializing in the ₹2–5 Crore segment, his expertise bridges the gap between 
              elite developers and discerning buyers.
            </p>
            
            <p className="about-desc">
              Integrity, transparency, and an unparalleled understanding of market dynamics 
              form the cornerstone of his advisory. Every client receives personalized 
              strategies designed to secure the perfect residence or maximize 
              investment returns.
            </p>
            
            <div className="credibility-block">
              <div className="cred-item">
                <span className="cred-icon">📍</span>
                <div>
                  <strong>Corporate Office</strong>
                  <p>Malad East, Mumbai, Maharashtra 400097</p>
                </div>
              </div>
              <div className="cred-item">
                <span className="cred-icon">🏆</span>
                <div>
                  <strong>Awarded & Recognized</strong>
                  <p>Consistently ranked among top channel partners by premium developers.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
