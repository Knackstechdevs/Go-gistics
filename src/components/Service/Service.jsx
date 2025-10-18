import React from "react";
import { assets } from "../../assets/assets";
import { Tags, BadgeCheck } from "lucide-react";
import "./Service.css";

const Services = () => {
  return (
    <div id="Services" className="Service">
      <div className="Service-text">
        <h2>
          How we move your <br />
          goods step by step
        </h2>
        <p>
          Our comprehensive logistics services ensure your <br />
          goods are transported efficiently and reliably, from
          <br /> origin to destination.
        </p>
        <div className="Steps">
          <div className="Step">
            <div className="icon">
              <Tags />
            </div>
            <h3>Engineering Pricing</h3>
            <p>
              Evaluate how well the <br />
              logistics system selects <br />
              the most efficient <br />
              delivery routes.
            </p>
          </div>
          <div className="Step">
            <div className="icon">
              <BadgeCheck />
            </div>
            <h3>Delivery Guaranteed</h3>
            <p>
              Evaluate how well the <br />
              logistics system selects <br />
              the most efficient <br />
              delivery routes.
            </p>
          </div>
        </div>
      </div>
      <img src={assets.Image_7} alt="" />
    </div>
  );
};

export default Services;
