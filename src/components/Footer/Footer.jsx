import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <div id="Contact" className="footer">
      <div className="footer-links">
        <div className="footer-link">
          <div className="footer-logo">
            <img src={assets.Logo} alt="" />
            <h3>Go-gistics</h3>
          </div>
          <p>
            Go-gistics is a global <br />
            logistics brand serving <br />
            from south america.
          </p>
        </div>
        <div className="footer-link">
          <h3>Company</h3>
          <p>About Us</p>
          <p>Our Team</p>
          <p>Contact Us</p>
        </div>
        <div className="footer-link">
          <h3>Service</h3>
          <p>Sea Shipping</p>
          <p>Land Shipping</p>
          <p>Air Shipping</p>
        </div>
        <div className="footer-link">
          <h3>Shipping</h3>
          <p>Track Order</p>
          <p>Calculate</p>
          <p>Shipment Status</p>
        </div>
        <div className="footer-link">
          <h3>News</h3>
          <p>Our BLogs</p>
          <p>News</p>
        </div>
        <div className="footer-link">
          <img src={assets.Image_3} alt="" />
        </div>
      </div>
      <hr />
      <div className="footer-copyright">
        <p>Copyright Go-gistics</p>
        <p>Designed by Abdulbasit (Knackstechdevs)</p>
        {/* Change the icons incase of errors  */}
        <div className="footer-socials">
          <div className="icon">
            <Facebook />
          </div>
          <div className="icon">
            <Instagram />
          </div>
          <div className="icon">
            <Twitter />
          </div>
          <div className="icon">
            <Linkedin />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
