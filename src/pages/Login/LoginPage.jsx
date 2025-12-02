import React, { useState } from "react";
import "./LoginPage.css";
import NavBar from "../../components/NavBar/NavBar";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Frontend-only login simulation
    if (email && password) {
      // Example: simple role assignment based on email (can be customized)
      let role = "observer"; // default role
      if (email.includes("admin")) role = "admin";
      else if (email.includes("operator")) role = "operator";

      // Store role in localStorage (frontend-only)
      localStorage.setItem("userRole", role);

      // Navigate based on role
      if (role === "admin") {
        navigate("/admin-dashboard", { replace: true });
      } else if (role === "operator") {
        navigate("/operator-dashboard", { replace: true });
      } else {
        navigate("/observer-dashboard", { replace: true });
      }
    } else {
      setError("Please enter both email and password.");
    }
  };

  return (
    <div>
      <NavBar />
      <div className="login-container">
        <div className="login-box">
          <h2 className="login-heading">
            Welcome Back to <span className="highlight">VisionX-SS</span>
          </h2>
          <form className="login-form" onSubmit={handleLogin}>
            {error && <p className="error">{error}</p>}
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <p className="login-footer">
                Forgot your password? <a href="/recover-password">Recover Account</a>
              </p>
            </div>
            <button type="submit" className="login-button">
              Log In
            </button>
          </form>
          <p className="login-footer">
            Don’t have an account? <a href="/signup">Get Access</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
