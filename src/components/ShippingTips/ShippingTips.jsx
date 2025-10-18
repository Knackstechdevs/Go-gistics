import React from "react";
import "./ShippingTips.css";
import { assets } from "../../assets/assets";

const ShippingTips = () => {
  return (
    <div className="shipping-tips">
      <div className="ship-header-text">
        <div className="text-left">
          <h1>
            Your Go-To Hub for <br />
            Shipping Tips
          </h1>
        </div>
        <div className="text-right">
          <p>
            Get your package delivered with <br />
            speed and precision. We utilize the <br />
            low-emission.
          </p>
        </div>
      </div>
      <div className="tips">
        <div className="tip">
          <img src={assets.Image_13} alt="Supply Chain Management" />
          <div className="overlay"></div>
          <div className="text-content">
            <h3>
              Trends Shaping Global <br />
              Supply Chains
            </h3>
            <p>
              Get your packages delivered with speed and precision. We utilize
              low-emission vehicles and green logistics practices.
            </p>
          </div>
        </div>
        <div className="tip">
          <img src={assets.Image_10} alt="Freight Forwarding" />
          <div className="overlay"></div>
          <div className="text-content">
            <h3>
              Trends Shaping Global <br />
              Supply Chains
            </h3>
          </div>
        </div>
        <div className="tip">
          <img src={assets.Image_11} alt="Express & Courier Services" />
          <div className="overlay"></div>
          <div className="text-content">
            <h3>
              Trends Shaping Global <br />
              Supply Chains
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingTips;
