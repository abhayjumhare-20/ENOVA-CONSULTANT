import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="brand footer-logo">
              <span className="brand-symbol">E</span>
              <span className="brand-name">
                ENOVA
                <span>CONSULTANT</span>
              </span>
            </Link>

            <p>
              A partner in progress. Helping businesses find clarity,
              direction and opportunities for growth.
            </p>
          </div>

          <div className="footer-column">
            <h4>EXPLORE</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/services">Our Services</Link>
            <Link to="/approach">Our Approach</Link>
          </div>

          <div className="footer-column">
            <h4>CONNECT</h4>
            <Link to="/contact">Contact Us</Link>
            <Link to="/contact">Enquire Now</Link>
            <Link to="/services">Consulting</Link>
          </div>

          <div className="footer-social">
            <h4>CONTACT DETAILS</h4>
            <p><Mail size={16} /> info@enovaconsultant.com</p>
            <p><Phone size={16} /> +91 XXXXX XXXXX</p>
            <p><MapPin size={16} /> India</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} ENOVA CONSULTANT.
            All rights reserved.
          </p>
          <p>Designed for progress.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;