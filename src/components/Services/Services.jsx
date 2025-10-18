import React from 'react'
import './Services.css'
import { assets } from '../../assets/assets'

const Services = () => {
  return (
    <div className='services'>
      <div className="service-image">
        <div className="service-item">
          <img src={assets.Image_9} alt="Supply Chain Management" />
          <div className="overlay"></div>
          <div className="text-content">
            <h3>Supply Chain Management</h3>
            <p>Get your packages delivered with speed and precision. We utilize low-emission vehicles and green logistics practices.</p>
          </div>
        </div>
        <div className="service-item">
          <img src={assets.Image_10} alt="Freight Forwarding" />
          <div className="overlay"></div>
          <div className="text-content">
            <h3>Freight Forwarding</h3>
          </div>
        </div>
        <div className="service-item">
          <img src={assets.Image_11} alt="Express & Courier Services" />
          <div className="overlay"></div>
          <div className="text-content">
            <h3>Express & Courier Services</h3>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Services
