import React, { createContext, useContext, useState, useCallback } from 'react';

// Create context
const DetectionAlertContext = createContext();

// Custom hook to use the context
export const useDetectionAlert = () => {
  const context = useContext(DetectionAlertContext);
  if (!context) {
    throw new Error('useDetectionAlert must be used within a DetectionAlertProvider');
  }
  return context;
};

// Provider component
export const DetectionAlertProvider = ({ children }) => {
  const [detection, setDetection] = useState(null);

  // Show alert
  const showDetectionAlert = useCallback((data) => {
    setDetection(data);
  }, []);

  // Clear alert
  const clearDetectionAlert = useCallback(() => {
    setDetection(null);
  }, []);

  const value = {
    detection,
    showDetectionAlert,
    clearDetectionAlert,
  };

  return (
    <DetectionAlertContext.Provider value={value}>
      {children}
    </DetectionAlertContext.Provider>
  );
};
