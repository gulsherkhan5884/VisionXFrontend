import React from 'react';
import './ProcessSection.css';

const steps = [
  {
    number: "01",
    title: "Camera Deployment",
    description: "Real-time camera surveillance with precise coverage."
  },
  {
    number: "02",
    title: "Threat Analysis",
    description: "AI-powered detection of anomalies and threats."
  },
  {
    number: "03",
    title: "Alerts Management",
    description: "Instant alerts for rapid security response."
  },
  {
    number: "04",
    title: "Continuous Improvement",
    description: "Evolving with feedback and performance data."
  }
];

const ProcessSection = () => {
  return (
    <div className="process-section">
      <div className="process-content">
        <div className="process-left">
          <h2 className="process-title">
            How Do We <span style={{ color: 'rgb(199, 47, 72)' }}>Enhance</span> Security and Awareness?
          </h2>
          <p className="process-description">
            Our process is a systematic journey comprising four stages: Camera Deployment, Threat Analysis, Alerts Management, and Continuous Improvement.
          </p>
        </div>
        <div className="process-right">
          {steps.map((step) => (
            <div key={step.number} className="process-circle">
              <div className="circle-number">{step.number}</div>
              <h3 className="circle-title">{step.title}</h3>
              <p className="circle-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProcessSection;
