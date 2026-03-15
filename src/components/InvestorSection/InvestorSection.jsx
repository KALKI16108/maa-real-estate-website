import './InvestorSection.css';

const InvestorSection = () => {
  return (
    <section id="investors" className="section investor-section">
      <div className="container">
        <div className="investor-header">
          <h2 className="section-title text-white">Strategic <span>Wealth Creation</span></h2>
          <p className="investor-subtitle text-white">
            Mumbai's luxury real estate is a safe harbor for high-net-worth portfolios. 
            Capitalize on early-stage investments with unmatched ROI potential.
          </p>
        </div>

        <div className="investor-stats-grid">
          <div className="investor-stat-card glass-panel">
            <div className="stat-icon">📈</div>
            <h3 className="stat-percentage">12-15%</h3>
            <h4 className="stat-title">Average Capital Appreciation</h4>
            <p className="stat-desc">Historical yearly growth in premium Malad East and Western Suburbs luxury projects.</p>
          </div>
          <div className="investor-stat-card glass-panel">
            <div className="stat-icon">🔑</div>
            <h3 className="stat-percentage">3-5%</h3>
            <h4 className="stat-title">Rental Yields</h4>
            <p className="stat-desc">Consistent passive income driven by ultra-luxury expat and corporate demand.</p>
          </div>
          <div className="investor-stat-card glass-panel">
            <div className="stat-icon">🏙️</div>
            <h3 className="stat-percentage">VIP</h3>
            <h4 className="stat-title">Pre-Launch Access</h4>
            <p className="stat-desc">Enter at the lowest price band with exclusive builder allotments before public launch.</p>
          </div>
        </div>

        <div className="investor-cta-container">
          <div className="investor-cta-box glass-panel-dark">
            <h3 className="text-white">Looking to diversify your portfolio?</h3>
            <p className="text-white">Get our Q4 Mumbai Luxury Real Estate Market Report.</p>
            <a href="#contact" className="btn btn-primary mt-4">Connect with Advisor</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InvestorSection;
