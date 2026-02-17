import React from "react";
import "../css/servicelist.css";

const services = [
  {
    name: "Furniture Repair",
    desc: "Fix tables, chairs, beds & cabinets",
    pricing: "Starting from ₹399",
  },
  {
    name: "Door Installation",
    desc: "New door fitting & hinge adjustment",
    pricing: "Price after inspection",
  },
  {
    name: "Cupboard Repair",
    desc: "Fix broken locks, drawers & panels",
    pricing: "Starting from ₹299",
  },
  {
    name: "Modular Kitchen Work",
    desc: "Complete kitchen woodwork solutions",
    pricing: "Get Quote",
  },
  {
    name: "Custom Furniture Making",
    desc: "New furniture design as per requirement",
    pricing: "Request Estimate",
  },
  {
    name: "Window Repair Service",
    desc: "Fix wooden windows & frames",
    pricing: "Starting from ₹249",
  },
];

const CarpenterList = () => {
  return (
    <div className="service-page">
      {/* Header */}
      <div className="service-header">
        <h1>Carpenter Services 🪚</h1>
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

export default CarpenterList;
