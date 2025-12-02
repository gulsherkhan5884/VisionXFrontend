import React, { useState, useEffect, useRef } from 'react';
import './AdminDashboard.css';
import Sidebar from '../../components/Sidebar/Sidebar';
import Footer from '../../components/Footer/Footer';
import Chatbot from '../../components/Chatbot/Chatbot';
import NoStreamImage from '../../assets/stream.png';
import { FaUser, FaVideo, FaCog } from 'react-icons/fa';
import { Chart, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
import DetectionPopup from '../../components/DetectionPopup/DetectionPopup';
import alertSound from '../../assets/alert.mp3';

Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const AdminDashboard = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [cpuUsage, setCpuUsage] = useState(35);
  const [ramUsage, setRamUsage] = useState(58);
  const [verifying, setVerifying] = useState(false);
  const [detection, setDetection] = useState(null); // Simulated detection
  const chartRef = useRef(null);
  const audioPlayer = useRef(null);

  // Initialize audio player
  useEffect(() => {
    audioPlayer.current = new Audio(alertSound);
    audioPlayer.current.volume = 0.3;
  }, []);

  // Simulate detection alerts every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const fakeDetection = {
        item: "Suspicious Object",
        timestamp: new Date().toISOString(),
        frame: null,
        verified: false
      };
      setDetection(fakeDetection);
      audioPlayer.current.play().catch(e => console.log("Audio play prevented:", e));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    setVideoError(false);
  };

  const getVideoFeedSrc = () => NoStreamImage;

  // Frontend-only verification
  const handleVerify = (isReal) => {
    setVerifying(true);
    setTimeout(() => {
      console.log("Threat verification simulated:", isReal);
      setDetection(null);
      setVerifying(false);
    }, 1000);
  };

  // Simulate CPU/RAM usage
  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage(Math.floor(Math.random() * 50) + 30);
      setRamUsage(Math.floor(Math.random() * 40) + 50);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Chart initialization
  useEffect(() => {
    if (chartRef.current) {
      const chart = new Chart(chartRef.current.getContext("2d"), {
        type: "bar",
        data: {
          labels: ["CPU Usage", "RAM Usage"],
          datasets: [
            {
              label: "CPU (%)",
              data: [cpuUsage, 0],
              backgroundColor: "#e63946",
              borderColor: "#b71c1c",
              borderWidth: 1,
            },
            {
              label: "RAM (%)",
              data: [0, ramUsage],
              backgroundColor: "#4caf50",
              borderColor: "#388e3c",
              borderWidth: 1,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: { y: { beginAtZero: true, max: 100 } },
          plugins: { legend: { display: true, position: "top" } },
        },
      });
      return () => chart.destroy();
    }
  }, [cpuUsage, ramUsage]);

  return (
    <div className="admin-dashboard">
      <Sidebar />
      <h2 className="heading">Admin Dashboard</h2>

      <div className="dashboard-container">
        <div className="top-section">
          <div className="video-section">
            <h3>Live Video Feed</h3>
            <div className="video-controls">
              <button className={`play-stop-button ${isPlaying ? "stop" : "play"}`} onClick={togglePlay}>
                {isPlaying ? "Stop" : "Play"}
              </button>
            </div>
            <div className="video-player">
              <img src={getVideoFeedSrc()} alt={isPlaying ? "Live Stream" : "No Stream"} />
              {videoError && <p className="error-message">Error loading stream</p>}
            </div>
          </div>

          <div className="system-performance">
            <h3>System Performance</h3>
            <div className="chart-container">
              <canvas ref={chartRef}></canvas>
            </div>
          </div>
        </div>

        {/* Detection Popup */}
        <div className="popup-container">
          {detection && (
            <DetectionPopup 
              detection={detection}
              onConfirm={() => handleVerify(true)}
              onReject={() => handleVerify(false)}
              verifying={verifying}
            />
          )}
        </div>

        <div className="stats-container">
          <div className="stat-card">
            <FaUser className="stat-icon" />
            <h3>Users</h3>
            <p>125 Active</p>
          </div>
          <div className="stat-card">
            <FaVideo className="stat-icon" />
            <h3>Active Streams</h3>
            <p>{isPlaying ? "1 Live" : "No Active Stream"}</p>
          </div>
          <div className="stat-card">
            <FaCog className="stat-icon" />
            <h3>Models</h3>
            <p>Simulation Only</p>
          </div>
        </div>
      </div>

      <Chatbot />
      <Footer />
    </div>
  );
};

export default AdminDashboard;
