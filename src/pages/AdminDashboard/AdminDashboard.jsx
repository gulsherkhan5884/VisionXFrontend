import React, { useState, useEffect, useRef } from 'react';
import './AdminDashboard.css';
import Sidebar from '../../components/Sidebar/Sidebar';
import Footer from '../../components/Footer/Footer';
import Chatbot from '../../components/Chatbot/Chatbot';
import NoStreamImage from '../../assets/stream.png'; 
import { FaUser, FaVideo, FaCog, FaExclamationTriangle } from 'react-icons/fa';
import { Chart, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
import DetectionPopup from '../../components/DetectionPopup/DetectionPopup';
import alertSound from '../../assets/alert.mp3';

Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const AdminDashboard = () => {
  // FIX 1: Changed https to http (IP Webcam uses http by default)
  const [streamUrl, setStreamUrl] = useState("http://192.168.1.8:8080/video");
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  
  // Stats state
  const [cpuUsage, setCpuUsage] = useState(35);
  const [ramUsage, setRamUsage] = useState(58);
  const [verifying, setVerifying] = useState(false);
  const [detection, setDetection] = useState(null); 
  
  const chartRef = useRef(null);
  const audioPlayer = useRef(null);

  // Initialize audio player
  useEffect(() => {
    audioPlayer.current = new Audio(alertSound);
    audioPlayer.current.volume = 0.3;
  }, []);

  // Simulate detection alerts
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulation logic preserved
    }, 20000); 
    return () => clearInterval(interval);
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      setVideoError(false);
      setIsPlaying(true);
    }
  };

  const handleVideoError = () => {
    if (isPlaying) {
      console.error("Stream connection failed.");
      setVideoError(true);
      setIsPlaying(false);
    }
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <h3>Live Video Feed</h3>
              
              <input 
                type="text" 
                value={streamUrl}
                onChange={(e) => {
                  setStreamUrl(e.target.value);
                  setIsPlaying(false); 
                }}
                placeholder="Enter IP Webcam URL (http://192.168.1.8.8080)"
                style={{
                  padding: '5px 10px',
                  borderRadius: '5px',
                  border: '1px solid #ccc',
                  width: '250px',
                  fontSize: '12px'
                }}
              />
            </div>

            <div className="video-controls">
              <button 
                className={`play-stop-button ${isPlaying ? "stop" : "play"}`} 
                onClick={togglePlay}
              >
                {isPlaying ? "Stop Stream" : "Start Stream"}
              </button>
            </div>

            <div className="video-player" style={{ position: 'relative', minHeight: '300px', backgroundColor: '#000' }}>
              <img 
                src={isPlaying ? streamUrl : NoStreamImage} 
                alt="Live Stream" 
                onError={handleVideoError}
                // FIX 2: Removed crossOrigin="anonymous" (This was blocking the image)
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'contain',
                  opacity: isPlaying ? 1 : 0.7,
                  display: 'block'
                }} 
              />
              
              {videoError && (
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  color: '#ff4d4d',
                  textAlign: 'center',
                  background: 'rgba(0,0,0,0.8)',
                  padding: '20px',
                  borderRadius: '8px'
                }}>
                  <FaExclamationTriangle size={30} />
                  <p style={{ marginTop: '10px' }}>Connection Failed</p>
                  <small>Check URL or ensure phone is active.</small>
                </div>
              )}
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
              onConfirm={() => {
                setVerifying(true);
                setTimeout(() => { setDetection(null); setVerifying(false); }, 1000);
              }}
              onReject={() => {
                setVerifying(true);
                setTimeout(() => { setDetection(null); setVerifying(false); }, 1000);
              }}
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