import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ThreatMap from '../../components/Map/ThreatMap';
import './ThreatDetail.css';

const ThreatDetail = () => {
  const { threatId } = useParams();
  const navigate = useNavigate();
  const [threat, setThreat] = useState(null);
  const [loading, setLoading] = useState(true);

  // Dummy data for frontend simulation
  const dummyThreat = {
    _id: threatId,
    item: 'Person',
    frame: '', // leave empty or add base64 string for image
    timestamp: new Date(),
    verified_by: 'Admin',
    verified_at: new Date(),
    location: { lat: 37.7749, lon: -122.4194 },
  };

  useEffect(() => {
    // Simulate fetching threat data
    setLoading(true);
    const timer = setTimeout(() => {
      setThreat(dummyThreat);
      setLoading(false);
    }, 500); // simulate network delay

    return () => clearTimeout(timer);
  }, [threatId]);

  if (loading) return <div className="loading">Loading threat details...</div>;
  if (!threat) return <div className="not-found">Threat not found</div>;

  return (
    <div className="threat-detail">
      <button className="back-button" onClick={() => navigate(-1)}>
        &larr; Back to Threats
      </button>
      
      <div className="threat-content">
        <div className="threat-image-container">
          {threat.frame ? (
            <img 
              src={`data:image/jpeg;base64,${threat.frame}`} 
              alt={`Detected ${threat.item}`}
              className="threat-image"
            />
          ) : (
            <div className="no-image">No image available</div>
          )}
        </div>
        
        <div className="threat-info">
          <h2>{threat.item?.toUpperCase() || 'UNKNOWN ITEM'}</h2>
          
          <div className="info-section">
            <h3>Detection Details</h3>
            <p><strong>Time:</strong> {threat.timestamp ? new Date(threat.timestamp).toLocaleString() : 'Unknown'}</p>
            {threat.verified_by && (
              <p><strong>Verified by:</strong> {threat.verified_by}</p>
            )}
            {threat.verified_at && (
              <p><strong>Verified at:</strong> {new Date(threat.verified_at).toLocaleString()}</p>
            )}
          </div>
          
          {threat.location && (
            <div className="map-section">
              <h3>Location</h3>
              <p>Coordinates: {threat.location.lat.toFixed(6)}, {threat.location.lon.toFixed(6)}</p>
              <div className="map-container">
                <ThreatMap location={threat.location} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ThreatDetail;