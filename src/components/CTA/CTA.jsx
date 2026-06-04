import "./CTA.css";

function CTA() {
  return (
    <section className="cta">
      <div className="container cta-wrapper">
        
        <div className="cta-content">
          <h2>
            Ready to Move Your Cargo
            <span> Across the World?</span>
          </h2>

          <p>
            Get fast, reliable and secure logistics solutions tailored
            for your business needs. Let’s grow your supply chain together.
          </p>

          <div className="cta-buttons">
            <button className="btn-primary">
              Get Quote
            </button>

            <button className="btn-secondary">
              Contact Us
            </button>
          </div>
        </div>

        <div className="cta-card">
          <div className="cta-box">
            <h3>24/7 Support</h3>
            <p>We are always available for your logistics needs.</p>
          </div>

          <div className="cta-box">
            <h3>Fast Delivery</h3>
            <p>Optimized routes ensure quick shipping worldwide.</p>
          </div>

          <div className="cta-box">
            <h3>Global Reach</h3>
            <p>We operate in 100+ countries worldwide.</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default CTA;