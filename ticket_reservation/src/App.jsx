import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
  });

  const [trains] = useState([
    {
      id: 1,
      name: "Rajdhani Express",
      from: "New Delhi",
      to: "Mumbai Central",
      departure: "06:00 AM",
      arrival: "08:30 PM",
      seats: 45,
      bogie: "AC 2 Tier",
    },
    {
      id: 2,
      name: "Shatabdi Express",
      from: "Bhopal",
      to: "New Delhi",
      departure: "07:10 AM",
      arrival: "02:25 PM",
      seats: 30,
      bogie: "AC Chair Car",
    },
    {
      id: 3,
      name: "Duronto Express",
      from: "Kolkata",
      to: "Delhi",
      departure: "08:45 PM",
      arrival: "11:20 AM",
      seats: 12,
      bogie: "Sleeper Class",
    },
    {
      id: 4,
      name: "Vande Bharat Express",
      from: "Chennai",
      to: "Bengaluru",
      departure: "05:50 AM",
      arrival: "10:15 AM",
      seats: 67,
      bogie: "Executive Chair Car",
    },
  ]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleForm = () => setShowSignup(!showSignup);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (showSignup) {
      alert("Signup successful! Now login to continue.");
      setShowSignup(false);
    } else {
      alert("Login successful!");
      setIsLoggedIn(true);
    }
  };

  const handleBook = (train) => {
    alert(`Booking confirmed for ${train.name} (${train.bogie})`);
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo">
          🚆 <span>Indian RailConnect</span>
        </div>
      </header>

      {!isLoggedIn ? (
        <div className="auth-container">
          <form className="auth-form" onSubmit={handleSubmit}>
            <h2>{showSignup ? "Create an Account" : "Login to Your Account"}</h2>

            {showSignup && (
              <input
                type="text"
                name="fullname"
                placeholder="Full Name"
                value={formData.fullname}
                onChange={handleChange}
                required
              />
            )}

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button type="submit" className="btn-primary">
              {showSignup ? "Sign Up" : "Login"}
            </button>

            <p className="toggle-text">
              {showSignup ? (
                <>
                  Already have an account?{" "}
                  <span onClick={toggleForm}>Login here</span>
                </>
              ) : (
                <>
                  Don’t have an account?{" "}
                  <span onClick={toggleForm}>Sign up here</span>
                </>
              )}
            </p>
          </form>
        </div>
      ) : (
        <div className="dashboard">
          <h2 className="dashboard-title">Available Trains</h2>
          <div className="train-list">
            {trains.map((train) => (
              <div key={train.id} className="train-card">
                <div className="train-header">
                  <h3>{train.name}</h3>
                  <p>
                    {train.from} ➜ {train.to}
                  </p>
                </div>
                <div className="train-details">
                  <p>
                    <strong>Departure:</strong> {train.departure}
                  </p>
                  <p>
                    <strong>Arrival:</strong> {train.arrival}
                  </p>
                  <p>
                    <strong>Seats Available:</strong>{" "}
                    {train.seats > 0 ? train.seats : "Full"}
                  </p>
                  <p>
                    <strong>Bogie Type:</strong> {train.bogie}
                  </p>
                </div>
                <button
                  className="btn-book"
                  disabled={train.seats === 0}
                  onClick={() => handleBook(train)}
                >
                  {train.seats === 0 ? "Sold Out" : "Book Now"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
