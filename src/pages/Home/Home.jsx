import Hero from "../../components/Hero/Hero";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import SectionTitle from "../../components/SectionTitle/SectionTitle";

import "./Home.css";

import {
  FaPlane,
  FaShip,
  FaTruck,
  FaGlobe,
  FaClock,
  FaShieldAlt,
  FaClipboardCheck,
  FaBoxOpen,
  FaShippingFast,
} from "react-icons/fa";

function Home() {
  const services = [
    {
      icon: <FaPlane />,
      title: "Air Freight",
      desc: "Fast global delivery with optimized air cargo services.",
    },
    {
      icon: <FaShip />,
      title: "Sea Freight",
      desc: "Reliable and cost-effective international shipping.",
    },
    {
      icon: <FaTruck />,
      title: "Road Freight",
      desc: "Seamless transportation across cities and borders.",
    },
  ];

  const process = [
    {
      icon: <FaClipboardCheck />,
      title: "Book Shipment",
    },
    {
      icon: <FaBoxOpen />,
      title: "Package Handling",
    },
    {
      icon: <FaShippingFast />,
      title: "Fast Delivery",
    },
  ];

  return (
    <>
      <Navbar />

      <Hero />

      {/* Services */}
      <section className="services-section">
        <div className="container">
          <SectionTitle
            subtitle="What We Offer"
            title="Premium Logistics Services"
          />

          <div className="services-grid">
            {services.map((item, index) => (
              <div className="service-card" key={index}>
                <div className="service-icon">
                  {item.icon}
                </div>

                <h3>{item.title}</h3>
                <p>{item.desc}</p>

                <button className="card-btn">
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">
        <div className="container why-wrapper">
          <div className="why-image">
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200"
              alt="Logistics"
            />
          </div>

          <div className="why-content">
            <SectionTitle
              subtitle="Why Choose Us"
              title="Trusted Logistics Partner"
            />

            <div className="feature-list">
              <div className="feature-item">
                <FaGlobe />
                <div>
                  <h4>Global Network</h4>
                  <p>Operations in 100+ countries.</p>
                </div>
              </div>

              <div className="feature-item">
                <FaClock />
                <div>
                  <h4>On-Time Delivery</h4>
                  <p>Consistent and reliable shipments.</p>
                </div>
              </div>

              <div className="feature-item">
                <FaShieldAlt />
                <div>
                  <h4>Secure Cargo</h4>
                  <p>Safety-first transportation solutions.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="process-section">
        <div className="container">
          <SectionTitle
            subtitle="How It Works"
            title="Simple Shipping Process"
          />

          <div className="process-grid">
            {process.map((item, index) => (
              <div className="process-card" key={index}>
                <div className="process-icon">
                  {item.icon}
                </div>

                <h3>{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="stats-section">
        <div className="container stats-grid">
          <div>
            <h2>25+</h2>
            <p>Years Experience</p>
          </div>

          <div>
            <h2>100+</h2>
            <p>Countries Served</p>
          </div>

          <div>
            <h2>10K+</h2>
            <p>Shipments Delivered</p>
          </div>

          <div>
            <h2>98%</h2>
            <p>Customer Satisfaction</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container cta-box">
          <h2>Ready To Move Your Cargo Worldwide?</h2>

          <p>
            Get tailored logistics solutions for your business.
          </p>

          <button className="cta-btn">
            Request A Quote
          </button>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;