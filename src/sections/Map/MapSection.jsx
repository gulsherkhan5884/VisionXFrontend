import React from 'react';
import './MapSection.css';

const MapSection = () => {
  return (
    <div className="map-section">
      <h2 className="map-title">Find Us On Map</h2>
      <div className="map-container">
        <iframe
          title="Location Map"
          src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE
"
          allowFullScreen
          aria-hidden="false"
          tabIndex="0"
          className="map-frame"
        ></iframe>
      </div>
    </div>
  );
};

export default MapSection;
