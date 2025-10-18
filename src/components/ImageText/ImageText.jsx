import React from "react";
import "./ImageText.css";
import { assets } from "../../assets/assets";
import { LockKeyhole, Gem } from "lucide-react";

const ImageText = () => {
  return (
    <div className="image-text">
      <div className="image">
        <img src={assets.Image_6} alt="" />
      </div>
      <div className="text">
        <p>
          Evaluate how well the logistics system selects the <br />
          most efficient delivery routes. This involves real-
          <br />
          time traffic data, distance calculations, and delivery <br />
          schedules. Effective routes optimization reduces <br />
          delivery times.
        </p>
        <h1>Reliability</h1>
        <p>
          Assesses the overall time taken from the order placement. <br />
          This includes order processing.
        </p>
        <hr />
        <div className="features">
          <div className="icon"><LockKeyhole stroke-width="1px" /></div>
          <h2>Security</h2>
        </div>
        <hr />
        <div className="features">
          <div className="icon"><Gem stroke-width="1px" /></div>
          <h2>Expertise</h2>
        </div>
      </div>
    </div>
  );
};

export default ImageText;
