import React, { useState, useEffect } from "react";
import "./ReportPage.css";
import Sidebar from "../../components/Sidebar/Sidebar";
import DetectionPopup from "../../components/DetectionPopup/DetectionPopup";
import { useDetectionAlert } from "../DetectionAlert/DetectionAlertContext";

function ReportPage() {
  const [detections, setDetections] = useState({
    verified: [],
    unverified: []
  });
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState(false);
  const { showDetectionAlert } = useDetectionAlert();

  // Dummy data for frontend simulation
  const dummyDetections = {
    verified: [
      {
        _id: "v1",
        item: "Person",
        frame: "", // leave empty or add base64 sample
        timestamp: new Date()
      },
      {
        _id: "v2",
        item: "Vehicle",
        frame: "",
        timestamp: new Date()
      }
    ],
    unverified: [
      {
        _id: "u1",
        item: "Animal",
        frame: "",
        timestamp: new Date()
      },
      {
        _id: "u2",
        item: "Unknown Object",
        frame: "",
        timestamp: new Date()
      }
    ]
  };

  // Simulate fetching detections
  const fetchDetections = () => {
    setLoading(true);
    setTimeout(() => {
      setDetections(dummyDetections);
      setLoading(false);
    }, 500); // simulate network delay
  };

  useEffect(() => {
    fetchDetections();

    // Simulate real-time detection alerts
    const interval = setInterval(() => {
      const newDetection = {
        _id: `u${Math.floor(Math.random() * 1000)}`,
        item: "Simulated Object",
        frame: "",
        timestamp: new Date()
      };
      setDetections(prev => ({
        ...prev,
        unverified: [newDetection, ...prev.unverified]
      }));
      showDetectionAlert(newDetection);
    }, 10000); // every 10 seconds

    return () => clearInterval(interval);
  }, [showDetectionAlert]);

  // Simulate verification
  const handleVerify = (detectionId, isReal) => {
    setVerifying(true);
    setTimeout(() => {
      setDetections(prev => {
        const unverified = prev.unverified.filter(d => d._id !== detectionId);
        const verified = isReal
          ? prev.verified.concat(prev.unverified.find(d => d._id === detectionId))
          : prev.verified;
        return { unverified, verified };
      });
      setVerifying(false);
    }, 500);
  };

  if (loading) return <div className="loading">Loading detections...</div>;

  return (
    <div className="report-page-container">
      <div className="sidebar">
        <Sidebar />
      </div>
      <div className="report-content">
        <h1 className="report-title">Detection Report</h1>
        
        <div className="detections-section">
          <h2>Verified Threats</h2>
          {detections.verified.length > 0 ? (
            <div className="detections-container">
              <table className="detections-table">
                <thead>
                  <tr>
                    <th>Object</th>
                    <th>Image</th>
                    <th>Time</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {detections.verified.map((detection) => (
                    <tr key={`verified-${detection._id}`}>
                      <td>{detection.item}</td>
                      <td>
                        {detection.frame ? (
                          <img 
                            src={`data:image/jpeg;base64,${detection.frame}`}
                            alt="Detected threat"
                            className="detection-thumbnail"
                          />
                        ) : (
                          <div className="no-image">No Image</div>
                        )}
                      </td>
                      <td>{detection.timestamp.toLocaleString()}</td>
                      <td className="verified-badge">Verified</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="no-detections">No verified threats found.</p>
          )}
        </div>

        <div className="detections-section">
          <h2>Pending Verification</h2>
          {detections.unverified.length > 0 ? (
            <div className="detections-container">
              <table className="detections-table">
                <thead>
                  <tr>
                    <th>Object</th>
                    <th>Image</th>
                    <th>Time</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {detections.unverified.map((detection) => (
                    <tr key={`unverified-${detection._id}`}>
                      <td>{detection.item}</td>
                      <td>
                        {detection.frame ? (
                          <img 
                            src={`data:image/jpeg;base64,${detection.frame}`}
                            alt="Detected threat"
                            className="detection-thumbnail"
                          />
                        ) : (
                          <div className="no-image">No Image</div>
                        )}
                      </td>
                      <td>{detection.timestamp.toLocaleString()}</td>
                      <td className="actions-cell">
                        <button 
                          onClick={() => handleVerify(detection._id, true)}
                          className="verify-btn real"
                          disabled={verifying}
                        >
                          {verifying ? "Processing..." : "Confirm"}
                        </button>
                        <button 
                          onClick={() => handleVerify(detection._id, false)}
                          className="verify-btn fake"
                          disabled={verifying}
                        >
                          {verifying ? "Processing..." : "False Alarm"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="no-detections">No threats pending verification.</p>
          )}
        </div>
      </div>

      <DetectionPopup 
        onConfirm={(detection) => handleVerify(detection._id, true)}
        onReject={(detection) => handleVerify(detection._id, false)}
        verifying={verifying}
      />
    </div>
  );
}

export default ReportPage;
