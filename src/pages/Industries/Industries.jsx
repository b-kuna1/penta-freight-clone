import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Industries.css";

import {
  FaCar,
  FaShoppingBag,
  FaHeartbeat,
  FaMicrochip,
  FaPlane,
  FaIndustry,
} from "react-icons/fa";

function Industries() {
  const industries = [
    {
      icon: <FaCar />,
      title: "Automotive",
      desc: "Efficient transportation and supply chain solutions for the automotive industry.",
    },
    {
      icon: <FaShoppingBag />,
      title: "Retail & E-Commerce",
      desc: "Fast and reliable logistics support for growing retail businesses.",
    },
    {
      icon: <FaHeartbeat />,
      title: "Healthcare",
      desc: "Secure and timely delivery of medical equipment and healthcare products.",
    },
    {
      icon: <FaMicrochip />,
      title: "Technology",
      desc: "Advanced logistics solutions for electronics and technology companies.",
    },
    {
      icon: <FaPlane />,
      title: "Aerospace",
      desc: "Specialized freight services for aerospace and aviation sectors.",
    },
    {
      icon: <FaIndustry />,
      title: "Manufacturing",
      desc: "Streamlined logistics for industrial and manufacturing operations.",
    },
  ];

  return (
    <>
      <Navbar />

      <section className="industries-hero">
        <div className="container">
          <h1>Industries We Serve</h1>

          <p>
            Delivering tailored logistics and freight forwarding solutions
            across diverse industries worldwide.
          </p>
        </div>
      </section>

      <section className="industries-section">
        <div className="container">
          <div className="section-header">
            <span>Our Expertise</span>
            <h2>Industry-Specific Logistics Solutions</h2>
          </div>

          <div className="industries-grid">
            {industries.map((industry, index) => (
              <div className="industry-card" key={index}>
                <div className="industry-icon">
                  {industry.icon}
                </div>

                <h3>{industry.title}</h3>

                <p>{industry.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          <div>
            <h2>25+</h2>
            <p>Years Experience</p>
          </div>

          <div>
            <h2>100+</h2>
            <p>Countries Covered</p>
          </div>

          <div>
            <h2>10K+</h2>
            <p>Shipments Delivered</p>
          </div>

          <div>
            <h2>98%</h2>
            <p>Client Satisfaction</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Industries;