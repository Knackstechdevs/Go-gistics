import React from "react";
import "./FooterHero.css";
import { MoveRight } from "lucide-react";
import { assets } from "../../assets/assets";

function FooterHero() {
  return (
    <div className="footer-hero">
      <img src={assets.Image_12} alt="" />
      <div className="footer-hero-text">
        <h1>
          Moving Your Goods. Moving <br />
          Your Business Forward.
        </h1>
        <p>
          We go beyond transportation. we deliver trust, <br />
          efficiency, and reliability.
        </p>
        <div className="hero-btn">
          <button>Let's ship now</button>
          <div className="icon">
            <MoveRight />
          </div>
        </div>
      </div>
    </div>
  );
}

export default FooterHero;
