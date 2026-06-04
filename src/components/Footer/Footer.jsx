import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        
        <div className="footer-about">
          <h2>Penta Freight</h2>

          <p>
            Delivering world-class logistics and freight forwarding
            solutions across the globe with speed, reliability,
            and innovation.
          </p>

          <div className="social-icons">
            <a href="/">
              <FaFacebookF />
            </a>

            <a href="/">
              <FaInstagram />
            </a>

            <a href="/">
              <FaLinkedinIn />
            </a>

            <a href="/">
              <FaTwitter />
            </a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="/">Home</a>
          <a href="/industries">Industries</a>
          <a href="/pentakul">Pentakul</a>
          <a href="/">About Us</a>
        </div>

        <div className="footer-links">
          <h3>Services</h3>

          <a href="/">Air Freight</a>
          <a href="/">Sea Freight</a>
          <a href="/">Road Transport</a>
          <a href="/">Warehousing</a>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>

          <p>
            <FaMapMarkerAlt />
            Dubai, UAE
          </p>

          <p>
            <FaPhoneAlt />
            +971 123 456 789
          </p>

          <p>
            <FaEnvelope />
            info@pentafreight.com
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © 2025 Penta Freight. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;