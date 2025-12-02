import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ThreatCard.css';

const ThreatCard = ({ threat, onClick }) => {
  const navigate = useNavigate();

  // Default to verified if field doesn't exist
  const isVerified = threat.verified !== false;

  // Frontend-only navigation fallback
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (threat.id) {
      navigate(`/threats/${threat.id}`); // use local id or dummy id
    } else {
      console.log("Clicked threat:", threat.item); // fallback for frontend demo
    }
  };

  return (
    <div 
      className={`threat-card ${isVerified ? 'verified' : 'unverified'}`}
      onClick={handleClick}
    >
      <div className="threat-image-container">
        {threat.frame && (
          <img 
            src={`data:image/jpeg;base64,${threat.frame}`} 
            alt="Detected threat" 
            className="threat-image"
          />
        )}
        <div className="threat-status">
          {isVerified ? 'Verified' : 'Unverified'}
        </div>
      </div>

      <div className="threat-info">
        <h3 className="threat-item">{threat.item}</h3>
        <p className="threat-time">
          {threat.timestamp 
            ? new Date(threat.timestamp).toLocaleString() 
            : "No timestamp"}
        </p>

        {isVerified && threat.verified_by && (
          <p className="verified-by">
            Verified by: {threat.verified_by} {/* Can use dummy name */}
          </p>
        )}
      </div>
    </div>
  );
};

export default ThreatCard;
