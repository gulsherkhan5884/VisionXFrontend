import React, { useState } from "react";
import "../RecoverPassword/RecoverPassword.css";
import Footer from "../../components/Footer/Footer";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleReset = (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    // Simulate successful password reset
    setSuccess(true);
    setTimeout(() => navigate("/login"), 3000); // redirect after 3 seconds
  };

  return (
    <div>
      <div className="recover-container">
        <div className="recover-box">
          <h2 className="recover-heading">
            Reset <span className="highlight">Password</span>
          </h2>

          {!success ? (
            <form className="recover-form" onSubmit={handleReset}>
              <div className="input-group">
                <label htmlFor="password">New Password</label>
                <input
                  type="password"
                  id="password"
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div className="input-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="recover-button">
                Reset Password
              </button>
            </form>
          ) : (
            <div className="popup">
              <h3>Password Reset Successful!</h3>
              <p>You’ll be redirected to the login page shortly.</p>
            </div>
          )}

          {error && <div className="error-message">{error}</div>}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ResetPassword;
