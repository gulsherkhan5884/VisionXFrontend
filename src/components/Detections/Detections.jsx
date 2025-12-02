import React, { useState, useEffect } from "react";

function DetectionComponent() {
  const [detections, setDetections] = useState([]);

  // Create a fake detection entry
  const addDetection = () => {
    const newDetection = {
      item: "Item " + Math.floor(Math.random() * 100),
      timestamp: new Date().toLocaleTimeString(),
    };

    setDetections((prev) => [...prev, newDetection]);
  };

  // Simulate detection every 5 seconds
  useEffect(() => {
    const interval = setInterval(addDetection, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h3>Detection Component</h3>
      <ul>
        {detections.map((d, index) => (
          <li key={index}>
            {d.item} detected at {d.timestamp}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DetectionComponent;
