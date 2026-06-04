import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>

      <div className="container hero-content">
        <span className="hero-badge">
          Global Logistics Solutions
        </span>

        <h1>
          Moving Your Business
          <span> Across The World</span>
        </h1>

        <p>
          Reliable freight forwarding, supply chain management,
          and logistics solutions tailored to your business needs.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">
            Get Started
          </button>

          <button className="btn-secondary">
            Learn More
          </button>
        </div>

        <div className="hero-stats">
          <div>
            <h3>25+</h3>
            <p>Years Experience</p>
          </div>

          <div>
            <h3>100+</h3>
            <p>Countries Served</p>
          </div>

          <div>
            <h3>10K+</h3>
            <p>Shipments Delivered</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;