import React, { useState } from "react";
import "../css/auth.css";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const navigate = useNavigate();

  // ✅ Toggle Login/Register
  const [isLogin, setIsLogin] = useState(true);

  // ✅ Form Data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // ✅ Input Change Handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      console.log("Login Data:", {
        email: formData.email,
        password: formData.password,
      });

      alert("Login Successful ✅");
      navigate("/");
    } else {
      console.log("Register Data:", formData);

      alert("Registration Successful 🎉");
      setIsLogin(true);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* ✅ Heading */}
        <h2>{isLogin ? "Login" : "Register"}</h2>

        <p>
          {isLogin
            ? "Welcome back to Rapid Services 🚀"
            : "Create your Rapid Services account ✨"}
        </p>

        {/* ✅ Form */}
        <form onSubmit={handleSubmit}>
          {/* ✅ Name only for Register */}
          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          )}

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          {/* Button */}
          <button type="submit">
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        {/* ✅ Toggle Link */}
        <p className="auth-link">
          {isLogin ? "Don't have an account?" : "Already have an account?"}

          <span
            style={{
              color: "blue",
              cursor: "pointer",
              marginLeft: "5px",
            }}
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Register" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Auth;
