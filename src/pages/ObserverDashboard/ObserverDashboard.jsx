import React, { useState } from "react";
import "./ObserverDashboard.css";
import Sidebar from "../../components/Sidebar/Sidebar";
import Footer from "../../components/Footer/Footer";
import NoStreamImage from "../../assets/nostream.jpg"; // Placeholder image

const ObserverDashboardPage = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedModel, setSelectedModel] = useState("v8n");

  // Profile Picture URL (Fixed)
  const pfp = "https://via.placeholder.com/50";

  // Function to toggle play/stop
  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  // Function to handle model change
  const handleModelChange = (event) => {
    const model = event.target.value;
    setSelectedModel(model);
    console.log(`Switched to model: ${model}`);
  };

  // Video feed is now just a placeholder image
  const getVideoFeedSrc = () => {
    if (!isPlaying) {
      return NoStreamImage;
    }
    // Simulate different models by showing the same placeholder
    return NoStreamImage;
  };

  return (
    <div>
      <div className="main">
        <div className="Side">
          <Sidebar />
        </div>
        <div className="dashboard-container">
          <div className="main-content">
            {/* User Details */}
            <div className="user-details">
              <img src={pfp} alt="User" className="user-image" />
              <div className="user-info">
                <h4>
                  Name: <span>Observer 1</span>
                </h4>
                <h4>
                  Email: <span>Observer@gmail.com</span>
                </h4>
                <h4>
                  Role: <span>Observer</span>
                </h4>
              </div>
            </div>

            {/* Video Section */}
            <div className="video-section">
              <h3 className="video-title">Live Video Feed</h3>

              {/* Play/Stop Button and Dropdown */}
              <div className="video-controls">
                <button
                  className={`play-stop-button ${isPlaying ? "stop" : "play"}`}
                  onClick={togglePlay}
                >
                  {isPlaying ? "Stop" : "Play"}
                </button>
                <select
                  className="model-dropdown"
                  value={selectedModel}
                  onChange={handleModelChange}
                >
                  <option value="v8n">Model 1</option>
                  <option value="v11">Model 2</option>
                  <option value="cv">Model 3</option>
                </select>
              </div>

              {/* Video Player */}
              <div className="video-player">
                <div className="video-wrapper">
                  <img
                    src={getVideoFeedSrc()}
                    className="stream"
                    alt={isPlaying ? "Live Video Stream" : "No Video Available"}
                  />
                  {!isPlaying && <p className="info-message">Video stopped</p>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ObserverDashboardPage;