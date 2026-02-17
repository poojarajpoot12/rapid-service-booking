import React from "react";
import "../css/servicelist.css";

const services = [
  {
    name: "Haircut",
    desc: "Professional haircut at home",
    pricing: "Fixed ₹299",
  },
  {
    name: "Facial & Cleanup",
    desc: "Glow skin facial package",
    pricing: "Starting from ₹599",
  },
  {
    name: "Waxing Service",
    desc: "Full arms, legs & body waxing",
    pricing: "Starting from ₹499",
  },
  {
    name: "Bridal Makeup",
    desc: "Complete bridal makeup & styling",
    pricing: "Get Quote",
  },
  {
    name: "Hair Spa",
    desc: "Deep conditioning & smoothening",
    pricing: "Fixed Package ₹799",
  },
  {
    name: "Manicure & Pedicure",
    desc: "Complete hand & foot care service",
    pricing: "Starting from ₹399",
  },
];

const SalonList = () => {
  return (
    <div className="service-page">
      {/* Header */}
      <div className="service-header">
        <h1>Salon & Beauty Services 💇‍♀️✨</h1>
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

export default SalonList;
