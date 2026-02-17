import React, { useState } from "react";
import "../css/home.css";

import ElectricianPage from "../pages/electricianpage";
import PlumberPage from "../pages/plumberpage";
import CleanerPage from "../pages/cleanerpage";
import CarpanterPage from "../pages/carpanterpage";
import AcrepairPage from "../pages/carepairpage";
import SalonPage from "../pages/salonpage";
import { Navigate } from "react-router-dom";

const services = [
  { name: "Electrician", img: "/images/electrician.jpg" },
  { name: "Plumber", img: "/images/plumber.jpg" },
  { name: "Cleaning", img: "/images/cleaner.jpg" },
  { name: "AC Repair", img: "/images/ac-repair.jpg" },
  { name: "Carpenter", img: "/images/carpenter.jpg" },
  { name: "Salon", img: "/images/salon.jpg" },
];

const categories = [
  "Repair & Maintenance",
  "Home Cleaning",
  "Beauty & Wellness",
  "Packers & Movers",
];

const Home = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <div className="home-page">
      {/* ✅ Top Navbar */}
      <nav className="navbar">
        <h2 className="nav-logo">RAPID SERVICES</h2>

        <ul className="nav-links">
          <li onClick={()=>Navigate("/")}>Home</li>
          <li onClick={()=>Navigate('/booking')}>Bookings</li>
          <li>Services</li>
          <li>Profile</li>
        </ul>

        <button className="nav-btn">Login</button>
      </nav>

      {/* ✅ Main Content */}
      <div className="home-content">
        {/* Header */}
        <header className="top-header">
          <h1>Hello, Pooja 👋</h1>

          <input
            type="text"
            placeholder="Search services..."
            className="search-bar"
          />
        </header>

        {/* ✅ Popular Services */}
        <section className="section">
          <h2>Popular Services</h2>

          <div className="service-grid">
            {services.map((service, index) => (
              <div
                key={index}
                className="home-service-card"
                onClick={() => setSelectedService(service.name)}
              >
                <img
                  src={service.img}
                  alt={service.name}
                  className="service-img"
                />
                <p>{service.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ✅ Offer Banner */}
        <section className="offer-banner">
          <div>
            <h2>🎉 Get 20% OFF</h2>
            <p>On your first booking</p>
          </div>

          <button>Book Now</button>
        </section>

        {/* ✅ Categories */}
        <section className="section">
          <h2>Top Categories</h2>

          <div className="category-grid">
            {categories.map((cat, index) => (
              <div key={index} className="category-card">
                {cat}
              </div>
            ))}
          </div>
        </section>

        {/* ✅ Service Details Show Here */}
        <div className="service-details">
          {selectedService && (
            <h2 style={{ marginTop: "30px" }}>
              Showing: {selectedService} Services
            </h2>
          )}

          {selectedService === "Electrician" && <ElectricianPage />}
          {selectedService === "Plumber" && <PlumberPage />}
          {selectedService === "Cleaning" && <CleanerPage />}
          {selectedService === "AC Repair" && <AcrepairPage />}
          {selectedService === "Carpenter" && <CarpanterPage />}
          {selectedService === "Salon" && <SalonPage />}
        </div>
      </div>
    </div>
  );
};

export default Home;
