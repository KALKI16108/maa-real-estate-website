import './WhyChooseUs.css';

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="section why-us-section">
      <div className="container">
        <div className="why-us-content">
          <div className="why-us-text">
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Why Choose <br/><span>Suresh Banka</span>
            </h2>
            <p className="why-us-desc">
              With over 15 years of deep expertise in Mumbai's luxury real estate market, 
              we offer more than just property transactions—we provide strategic wealth 
              advisory through real estate. Trust a MAHA RERA registered consultant for 
              your next legacy investment.
            </p>

            <div className="features-grid">
              <div className="feature-item">
                <div className="feature-icon">🛡️</div>
                <div>
                  <h4 className="feature-title">MAHA RERA Certified</h4>
                  <p className="feature-desc">100% compliant, transparent, and trustworthy advisory services.</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🏢</div>
                <div>
                  <h4 className="feature-title">Direct Builder Inventory</h4>
                  <p className="feature-desc">Access to exclusive VIP pre-launches and undiscounted inventory.</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">📈</div>
                <div>
                  <h4 className="feature-title">Investment Advisory</h4>
                  <p className="feature-desc">ROI-focused recommendations for high-net-worth portfolios.</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🤝</div>
                <div>
                  <h4 className="feature-title">End-to-End Assistance</h4>
                  <p className="feature-desc">From site visit to legal documentation, a seamless white-glove experience.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="why-us-image-container">
            <div className="glass-panel-dark experience-card">
              <h2 className="text-gold">15+</h2>
              <p>Years of Market<br/>Excellence</p>
            </div>
            {/* Can use another generic luxury image or placeholder here */}
            <div className="why-us-image-wrapper">
              <img src="/project-2.png" alt="Luxury Interior" className="why-us-image" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
