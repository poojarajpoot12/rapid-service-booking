import React from "react";
import "../css/service.css";
import { useNavigate } from "react-router-dom";

const serviceList = [
  {
    name: "Electrician",
    price: "Starting from ₹199",
    img: "/images/electrician.jpg",
  },
  {
    name: "Plumber",
    price: "Starting from ₹249",
    img: "/images/plumber.jpg",
  },
  {
    name: "Cleaning",
    price: "Starting from ₹399",
    img: "/images/cleaner.jpg",
  },
  {
    name: "AC Repair",
    price: "Starting from ₹499",
    img: "/images/ac-repair.jpg",
  },
  {
    name: "Carpenter",
    price: "Starting from ₹299",
    img: "/images/carpenter.jpg",
  },
  {
    name: "Salon at Home",
    price: "Starting from ₹599",
    img: "/images/salon.jpg",
  },
];

const Services = () => {
  const navigate = useNavigate();

  return (
    <div className="services-page">
      {/* ✅ Header */}
      <div className="services-header">
        <h1>All Services</h1>

        <button className="back-btn" onClick={() => navigate("/")}>
          ⬅ Back
        </button>
      </div>

      {/* ✅ Services Grid */}
      <div className="services-grid">
        {serviceList.map((service, index) => (
          <div key={index} className="service-card">
            <img
              src={service.img}
              alt={service.name}
              className="service-img"
            />

            <h3>{service.name}</h3>
            <p>{service.price}</p>

            <button
              className="book-btn"
              onClick={() => navigate("/booking")}
            >
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
