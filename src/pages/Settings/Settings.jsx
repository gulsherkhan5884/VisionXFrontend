import React, { useState } from "react";
import "./Settings.css";
import Sidebar from "../../components/Sidebar/Sidebar";
import Footer from "../../components/Footer/Footer";

const SettingsPage = () => {
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("john@example.com");
  const [password, setPassword] = useState("********");
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [isEditingPassword, setIsEditingPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("Details updated successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  const renderInput = (label, value, setValue, isEditing, setIsEditing, type = "text") => (
    <div className="form-group">
      <label>{label}</label>
      <div className="input-group">
        <input
          type={type}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          readOnly={!isEditing}
          className={isEditing ? "editable" : ""}
        />
        <button
          type="button"
          className="edit-button"
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? "Save" : "Edit"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="footer">
      <div className="main">
        <div className="Side"><Sidebar /></div>
        <div className="settings-page">
          <h2 className="settings-title">Settings</h2>
          <form onSubmit={handleSubmit} className="settings-form">
            {renderInput("Name", name, setName, isEditingName, setIsEditingName)}
            {renderInput("Email", email, setEmail, isEditingEmail, setIsEditingEmail, "email")}
            {renderInput("New Password", password, setPassword, isEditingPassword, setIsEditingPassword, "password")}
            {message && <p className="message">{message}</p>}
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default SettingsPage;