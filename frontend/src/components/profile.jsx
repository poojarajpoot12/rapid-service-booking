import React from "react";
import "../css/profile.css";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();

  return (
    <div className="profile-page">
      {/* ✅ Top Header */}
      <div className="profile-header">
        <h1>My Profile</h1>
        <button className="back-btn" onClick={() => navigate("/")}>
          ⬅ Back to Home
        </button>
      </div>

      {/* ✅ Profile Card */}
      <div className="profile-card">
        <img
          src="/images/user.png"
          alt="User"
          className="profile-img"
        />

        <h2>Pooja Rajpoot</h2>
        <p className="profile-email">pooja@gmail.com</p>

        {/* ✅ Info Section */}
        <div className="profile-info">
          <div className="info-box">
            <h4>Phone</h4>
            <p>+91 98765 43210</p>
          </div>

          <div className="info-box">
            <h4>Address</h4>
            <p>Indore, Madhya Pradesh</p>
          </div>

          <div className="info-box">
            <h4>Joined</h4>
            <p>Feb 2026</p>
          </div>
        </div>

        {/* ✅ Buttons */}
        <div className="profile-actions">
          <button className="edit-btn">Edit Profile</button>
          <button className="logout-btn">Logout</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
