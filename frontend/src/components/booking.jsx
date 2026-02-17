import React, { useState } from "react";
import "../css/booking.css";

const BookingPage = ({ serviceName }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    date: "",
    time: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      `✅ Booking Confirmed!\n\nService: ${serviceName}\nName: ${formData.name}\nDate: ${formData.date}`
    );

    console.log("Booking Data:", formData);
  };

  return (
    <div className="booking-page">
      <h1>📌 Book Your Service</h1>

      <h2>{serviceName}</h2>

      <form className="booking-form" onSubmit={handleSubmit}>
        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Enter Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        {/* Phone */}
        <input
          type="text"
          name="phone"
          placeholder="Enter Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        {/* Address */}
        <textarea
          name="address"
          placeholder="Enter Address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        {/* Date */}
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        {/* Time */}
        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        />

        {/* Button */}
        <button type="submit">Confirm Booking ✅</button>
      </form>
    </div>
  );
};

export default BookingPage;
