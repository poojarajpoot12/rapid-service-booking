import React from "react";
import "../css/servicelist.css";

const services = [
  {
    name: "Fan Repair",
    desc: "Fix fan wiring & motor issues",
    pricing: "Starting from ₹249",
  },
  {
    name: "Switch Board Repair",
    desc: "Replace damaged switches & sockets",
    pricing: "Price after inspection",
  },
  {
    name: "Light Installation",
    desc: "Install new lights & fixtures",
    pricing: "Starting from ₹199",
  },
  {
    name: "Home Wiring Service",
    desc: "Complete wiring solution for home",
    pricing: "Request Estimate",
  },
  {
    name: "Inverter Installation",
    desc: "Setup inverter after inspection",
    pricing: "Get Quote",
  },
  {
    name: "MCB & Fuse Repair",
    desc: "Fix power trip & fuse problems",
    pricing: "Starting from ₹299",
  },
];

const ElectricianList = () => {
  return (
    <div className="service-page">
      {/* Header */}
      <div className="service-header">
        <h1>Electrician Services ⚡</h1>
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

export default ElectricianList;
