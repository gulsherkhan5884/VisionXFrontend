import React, { useState } from 'react';
import { FaVideo, FaBullhorn, FaRobot, FaCloud, FaBrain, FaBell } from 'react-icons/fa';
import './PricingSection.css';
import { Link } from 'react-router-dom';

export const servicesPricingData = [
  {
    title: "Video Streaming",
    description: "High-quality video with minimal latency for smooth surveillance.",
    icon: <FaVideo />,
    details: [
      "Real-time streaming",
      "Low-latency feed",
      "Resolution support",
      "Cross-device compatibility",
      "Adaptive streaming based on bandwidth"
    ]
  },
  {
    title: "Real-Time Monitoring",
    description: "24/7 surveillance with continuous video feed and real-time event detection.",
    icon: <FaBullhorn />,
    details: [
      "24/7 surveillance",
      "Multi-camera monitoring",
      "Real-time movement detection",
      "Live video display",
      "Recording for later review"
    ]
  },
  {
    title: "Suspicious Activity",
    description: "Detecting abnormal behaviors in real-time using AI and ML.",
    icon: <FaRobot />,
    details: [
      "Real-time abnormal behavior detection",
      "AI-powered analysis",
      "Instant alerts to authorities",
      "Reduced false positives",
      "Customizable detection algorithms"
    ]
  },
  {
    title: "Cloud Infrastructure",
    description: "Scalable cloud solutions for secure surveillance data storage.",
    icon: <FaCloud />,
    details: [
      "Scalable cloud storage",
      "Remote access to footage",
      "High availability & reliability",
      "Data encryption",
      "Seamless IT system integration"
    ]
  },
  {
    title: "AI-Powered Analytics",
    description: "AI analyzes video feeds in real-time to generate insights.",
    icon: <FaBrain />,
    details: [
      "Real-time video analysis",
      "Pattern recognition",
      "Actionable insights",
      "Continuous ML improvement",
      "Reduced manual intervention"
    ]
  },
  {
    title: "Automated Alerts",
    description: "Real-time alerts for security teams and authorities upon detecting threats.",
    icon: <FaBell />,
    details: [
      "Instant notifications",
      "Customizable alert thresholds",
      "Multiple alert methods",
      "Real-time response management",
      "Emergency alerts"
    ]
  }
];

const PricingSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className="my-8" style={{ color: "white" }}>
      <h3 className="2xl:text-6xl xl:text-5xl lg:text-4xl md:text-3xl text-2xl font-semibold mb-3">
        Services <span style={{ color: "rgb(199,47,72)" }}>Detail</span>
      </h3>
      <div className="pricing-card-container">
        {servicesPricingData.map((service, index) => (
          <div key={index} className="pricing-card py-4 sm:text-xl text-lg flex flex-col justify-center items-center">
            <div className="icon mb-4 text-4xl">{service.icon}</div>
            <h5 className='px-4 font-medium'>{service.title}</h5>
            <p className="my-2 mt-3 px-4 text-center font-light sm:text-[16px] text-sm">{service.description}</p>
            <ul className='text-[14px] py-3 list-disc px-8 w-full'>
              {service.details.map((detail, i) => (
                <li key={i}>{detail}</li>
              ))}
            </ul>
            <Link to="/book-an-appointment" style={{ textDecoration: 'none', width: '100%' }}>
              <div 
                className='price-button w-2/3 rounded-full py-1 my-2 text-center mt-auto cursor-pointer'
                onMouseOver={() => setHoveredIndex(index)}
                onMouseOut={() => setHoveredIndex(null)}
              >
                <span className='text-2xl font-semibold'>
                  {hoveredIndex === index ? "Book Now" : "Learn More"}
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PricingSection;
