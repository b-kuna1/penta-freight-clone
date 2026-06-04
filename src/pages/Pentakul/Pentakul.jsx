import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Pentakul.css";

import {
  FaGlobe,
  FaChartLine,
  FaTruckMoving,
  FaShieldAlt,
} from "react-icons/fa";

function Pentakul() {
  const features = [
    {
      icon: <FaTruckMoving />,
      title: "Smart Logistics",
      desc: "Manage shipments efficiently with real-time tracking and automation.",
    },
    {
      icon: <FaChartLine />,
      title: "Analytics Dashboard",
      desc: "Gain insights into operations with powerful business analytics.",
    },
    {
      icon: <FaGlobe />,
      title: "Global Connectivity",
      desc: "Connect your supply chain worldwide from a single platform.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Secure Operations",
      desc: "Enterprise-grade security ensuring safe logistics management.",
    },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="pentakul-hero" id="contact">
        <div className="container">
          <div className="hero-content">
            <span className="tagline">
              Next Generation Logistics Platform
            </span>

            <h1>
              Transforming Logistics With
              <span> Pentakul</span>
            </h1>

            <p>
              A powerful digital platform designed to simplify logistics,
              optimize operations, and improve supply chain visibility.
            </p>

            <div className="hero-buttons">
              <button className="primary-btn">
                Start Free Trial
              </button>

              <button className="secondary-btn">
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <div className="section-title">
            <span>Why Pentakul?</span>
            <h2>Everything You Need In One Platform</h2>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <div className="feature-card" key={index}>
                <div className="feature-icon">
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="dashboard-section">
        <div className="container dashboard-wrapper">
          <div className="dashboard-content">
            <h2>Manage Everything From One Dashboard</h2>

            <p>
              Monitor shipments, manage operations, track performance,
              and generate reports using a centralized control panel.
            </p>

            <button className="primary-btn">
              Explore Platform
            </button>
          </div>

          <div className="dashboard-image">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200"
              alt="Dashboard"
            />
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="stats-section">
        <div className="container stats-grid">
          <div>
            <h2>500+</h2>
            <p>Global Clients</p>
          </div>

          <div>
            <h2>1M+</h2>
            <p>Shipments Tracked</p>
          </div>

          <div>
            <h2>99.9%</h2>
            <p>System Uptime</p>
          </div>

          <div>
            <h2>24/7</h2>
            <p>Support Available</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Pentakul;