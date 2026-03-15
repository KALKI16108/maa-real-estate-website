import './Testimonials.css';

const testimonialsData = [
  {
    id: 1,
    text: "Suresh's understanding of the luxury market is exceptional. He guided us to a premium property in Malad that perfectly aligned with our investment goals, securing it at a pre-launch rate.",
    name: "Rajesh S.",
    role: "HNI Investor",
    rating: 5
  },
  {
    id: 2,
    text: "Professional, transparent, and incredibly resourceful. MAA Real Estate Consultant made our transition to a new 4BHK seamless. Their direct builder connections saved us significant time.",
    name: "Anita V.",
    role: "Corporate Executive",
    rating: 5
  },
  {
    id: 3,
    text: "The level of personalized service is unmatched. From the initial consultation to the final paperwork, the entire experience was premium. Highly recommended for elite properties.",
    name: "Vikram M.",
    role: "Business Owner",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="section testimonials-section bg-off-white">
      <div className="container">
        <h2 className="section-title">Client <span>Testimonials</span></h2>
        <p className="section-subtitle">
          Trust earned through transparency, expertise, and delivering on promises.
        </p>
        
        <div className="testimonials-grid">
          {testimonialsData.map((testimonial, index) => (
            <div className={`testimonial-card delay-${(index + 1) * 100}`} key={testimonial.id}>
              <div className="quote-icon">"</div>
              <div className="rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className="testimonial-text">{testimonial.text}</p>
              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.name.charAt(0)}</div>
                <div className="author-info">
                  <h5 className="author-name">{testimonial.name}</h5>
                  <span className="author-role">{testimonial.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
