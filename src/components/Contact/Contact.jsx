import { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    budget: '',
    location: '',
    timeline: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simply construct a WhatsApp link
    const text = `Hi Suresh, I am interested in luxury properties.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nBudget: ${formData.budget}\nLocation: ${formData.location}`;
    const url = `https://wa.me/9198XXXXXXXX?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-info">
            <h2 className="section-title text-left">
              Begin Your <span>Journey</span>
            </h2>
            <p className="contact-desc">
              Schedule a confidential consultation to explore our exclusive portfolio 
              of luxury residences in Mumbai.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  <h4>Corporate Office</h4>
                  <p>A/207, Omkareshwar Apartment, <br/>
                    Mancher G Nagar, <br/>
                    Malad East, Mumbai - 400097
                  </p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div>
                  <h4>Direct Line</h4>
                  <p>+91 98XXXX XXXX</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">✉️</span>
                <div>
                  <h4>Email</h4>
                  <p>consulting@maarealestate.com</p>
                </div>
              </div>
            </div>

            <div className="map-container">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15072.087790518884!2d72.84687445!3d19.18342265!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b6ff63d30b9d%3A0xc3b5ed7f0c1c2ef3!2sMalad%20East%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{border: 0}} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location"
              ></iframe>
            </div>
          </div>

          <div className="contact-form-container glass-panel">
            <div className="form-header">
              <h3>Request Property List</h3>
              <p>Limited Inventory Available</p>
            </div>
            
            <form onSubmit={handleSubmit} className="lead-form">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="name" required placeholder="John Doe" onChange={handleChange} />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" name="phone" required placeholder="+91" onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" name="email" required placeholder="john@example.com" onChange={handleChange} />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Budget</label>
                  <select name="budget" required onChange={handleChange} defaultValue="">
                    <option value="" disabled>Select Budget</option>
                    <option value="2-3 Cr">₹2 - 3 Crore</option>
                    <option value="3-5 Cr">₹3 - 5 Crore</option>
                    <option value="5+ Cr">₹5+ Crore</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Timeline</label>
                  <select name="timeline" required onChange={handleChange} defaultValue="">
                    <option value="" disabled>Select Timeline</option>
                    <option value="Immediately">Immediately</option>
                    <option value="3-6 Months">3-6 Months</option>
                    <option value="Just Exploring">Just Exploring</option>
                  </select>
                </div>
              </div>
              
              <div className="form-group">
                <label>Preferred Location</label>
                <input type="text" name="location" placeholder="e.g. Malad East, Andheri West" onChange={handleChange} />
              </div>
              
              <button type="submit" className="btn btn-primary w-100 submit-btn">
                Connect via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
