import React from "react";
import "./StepByStep.css";
import { CheckCheck } from "lucide-react";
import { assets } from "../../assets/assets";

const StepByStep = () => {
  return (
    <div className="step-by-step">
      <div className="step-text">
        <h2>
        How we move <br />
        your goods Step <br />
        by Step
      </h2>
      <p>At Gogistics, we believe a smooth <br />journey for your goods starts with <br />a smart, organized process.</p>
      <img src={assets.Container} alt="" />
      </div>
      <div className="step-by">
        <div className="steps">
          <div className="icon">
            <CheckCheck />
          </div>
          <div className="step">
            <h3>Booking & Order Confirmation</h3>
            <p>
              Your place your request through our online or by contacting <br />
              our team. we confirm the details, shipment type, size, route, and
              time.
            </p>
          </div>
        </div>
        <div className="steps">
          <div className="icon">
            <CheckCheck />
          </div>
          <div className="step">
            <h3>Planning & Documentation</h3>
            <p>
              Our logistics expert prepare the best route, schedule, and transport <br />method for your cargo. we also handle all necessary.
            </p>
          </div>
        </div>
        <div className="steps">
          <div className="icon">
            <CheckCheck />
          </div>
          <div className="step">
            <h3>Secure Pickup</h3>
            <p>
              Our trained team collects your goods from your location or warehouse, <br />using proper packaging.
            </p>
          </div>
        </div>
        <div className="steps">
          <div className="icon">
            <CheckCheck />
          </div>
          <div className="step">
            <h3>Customs Clearance & Delicery</h3>
            <p>
              We manage the customs process. Your shipment is delivered to the <br />final destination on time and in perfect condition.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepByStep;
