import React from "react";
import "../css/servicelist.css";

const services = [
  {
    name: "Pipe Leakage Repair",
    desc: "Quick fix for small leaks & taps",
    pricing: "Starting from ₹299",
  },
  {
    name: "Bathroom Fitting",
    desc: "Full installation work after inspection",
    pricing: "Price after inspection",
  },
  {
    name: "Drain Blockage Removal",
    desc: "Depends on blockage level",
    pricing: "Get Quote",
  },
  {
    name: "Water Tank Cleaning",
    desc: "Complete cleaning service",
    pricing: "Fixed Package ₹999",
  },
  {
    name: "Tap Installation",
    desc: "New tap fitting & replacement",
    pricing: "Starting from ₹199",
  },
  {
    name: "Full Plumbing Service",
    desc: "Complete home plumbing solutions",
    pricing: "Request Estimate",
  },
];

const PlumberList = () => {
  return (
    <div className="service-page">
      {/* Header */}
      <div className="service-header">
        <h1>Plumber Services 🚰</h1>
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

export default PlumberList;
