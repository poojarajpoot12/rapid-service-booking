import React from "react";
import "../css/servicelist.css";

const services = [
  {
    name: "Home Deep Cleaning",
    desc: "Complete full house deep cleaning service",
    pricing: "Fixed Package ₹999",
  },
  {
    name: "Kitchen Cleaning",
    desc: "Oil & stain removal with deep scrub",
    pricing: "Starting from ₹499",
  },
  {
    name: "Bathroom Cleaning",
    desc: "Tiles, taps & complete bathroom cleanup",
    pricing: "Starting from ₹399",
  },
  {
    name: "Sofa Cleaning",
    desc: "Remove dust, stains & deep fabric cleaning",
    pricing: "Get Quote",
  },
  {
    name: "Carpet Cleaning",
    desc: "Professional carpet wash & drying service",
    pricing: "Price after inspection",
  },
  {
    name: "Full Office Cleaning",
    desc: "Cleaning for large commercial spaces",
    pricing: "Request Estimate",
  },
];

const CleaningList = () => {
  return (
    <div className="service-page">
      {/* Header */}
      <div className="service-header">
        <h1>Cleaning Services 🧹</h1>
        <p>Select a service and get an estimate</p>
      </div>

      {/* Services Grid */}
      <div className="service-list">
        {services.map((item, index) => (
          <div className="service-card" key={index}>
            {/* Info */}
            <div>
              <h3>{item.name}</h3>
              <p className="desc">{item.desc}</p>
              <p className="pricing">{item.pricing}</p>
            </div>

            {/* Button */}
            <button className="book-btn">Request Booking</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CleaningList;
