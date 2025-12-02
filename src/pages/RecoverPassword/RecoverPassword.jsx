import React, { useState } from "react";
import "./RecoverPassword.css";
import Footer from "../../components/Footer/Footer";

const RecoverPassword = () => {
  const [emailSent, setEmailSent] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  // Handle form submission (frontend only)
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setError("Please enter your email.");
      return;
    }

    // Simulate email sent
    setEmailSent(true);
    setError('');
    console.log("Simulated sending email to:", email);
  };

  return (
    <div>
      <div className="recover-container">
        <div className="recover-box">
          <h2 className="recover-heading">
            Recover Your <span className="highlight">Account</span>
          </h2>
          {!emailSent ? (
            <form className="recover-form" onSubmit={handleSubmit}>
              <div className="input-group">
                <label htmlFor="email">Enter your Email</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="recover-button">
                Send Email
              </button>
            </form>
          ) : (
            <div className="popup">
              <h3>Email Sent Successfully!</h3>
              <p>
                Please check your inbox for further instructions to recover your
                account.
              </p>
              <button
                className="close-popup"
                onClick={() => setEmailSent(false)}
              >
                OK
              </button>
            </div>
          )}

          {error && <div className="error-message">{error}</div>}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default RecoverPassword;
