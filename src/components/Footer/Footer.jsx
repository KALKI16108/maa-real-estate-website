import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer bg-dark text-white">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h2 className="brand-text">MAA</h2>
            <p className="brand-subtext text-gold">Real Estate Consultant</p>
            <p className="footer-about">
              Curating exceptional ultra-luxury real estate experiences in Mumbai for 
              discerning elite buyers and investors.
            </p>
          </div>
          
          <div className="footer-links">
            <h4 className="footer-heading">Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#projects">Luxury Projects</a></li>
              <li><a href="#why-us">Why Choose Us</a></li>
              <li><a href="#investors">For Investors</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h4 className="footer-heading">Legal</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Disclaimer</a></li>
              <li><a href="#">MAHA RERA Guidelines</a></li>
            </ul>
          </div>
          
          <div className="footer-contact">
            <h4 className="footer-heading">Follow Us</h4>
            <div className="social-links">
              <a href="#" className="social-icon">IN</a>
              <a href="#" className="social-icon">FB</a>
              <a href="#" className="social-icon">IG</a>
            </div>
            <p className="rera-text mt-4">
              <strong>MAHA RERA Registration:</strong><br/>
              A518000XXXXX
            </p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} MAA Real Estate Consultant. All Rights Reserved.</p>
          <p>Designed for Luxury</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
