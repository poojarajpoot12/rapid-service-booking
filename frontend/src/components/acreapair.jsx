import React from "react";
import "../css/servicelist.css";

const services = [
  {
    name: "AC Gas Refill",
    desc: "Cooling issue fix with gas top-up",
    pricing: "Starting from ₹1499",
  },
  {
    name: "AC General Service",
    desc: "Full cleaning & maintenance of AC",
    pricing: "Fixed Package ₹599",
  },
  {
    name: "AC Installation",
    desc: "Complete setup after inspection",
    pricing: "Price after inspection",
  },
  {
    name: "AC Uninstallation",
    desc: "Safe removal of AC unit",
    pricing: "Starting from ₹499",
  },
  {
    name: "AC Repair (No Cooling)",
    desc: "Fix compressor & cooling problems",
    pricing: "Get Quote",
  },
  {
    name: "AC PCB Repair",
    desc: "Circuit board repair & replacement service",
    pricing: "Request Estimate",
  },
];

const ACRepairList = () => {
  return (
    <div className="service-page">
      {/* Header */}
      <div className="service-header">
        <h1>AC Repair Services ❄️</h1>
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

export default ACRepairList;
