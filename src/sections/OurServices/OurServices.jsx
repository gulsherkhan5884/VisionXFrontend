import React from 'react';
import { FaVideo, FaUsers, FaBell, FaCloud, FaPlug, FaChartLine } from 'react-icons/fa';
import './OurServices.css';
import { Link } from 'react-router-dom';

const servicesData = [
  { title: "Video Streaming", description: "High-quality video streaming with minimal latency.", icon: <FaVideo /> },
  { title: "User Management", description: "Secure, scalable systems for managing user access.", icon: <FaUsers /> },
  { title: "Activity Detection", description: "Detect abnormal behavior in real-time and alert authorities.", icon: <FaBell /> },
  { title: "Cloud Infrastructure", description: "Cloud-based solutions that scale seamlessly.", icon: <FaCloud /> },
  { title: "System Integration", description: "Flexible system that adapts to new features and updates.", icon: <FaPlug /> },
  { title: "Reporting | Dashboards", description: "Quick reports and dashboards for actionable insights.", icon: <FaChartLine /> },
];

const OurServices = () => {
  return (
    <div className="our-services-container" style={{ color: "white", backgroundColor: "#171820" }}>
      <div>
        <h3 className="2xl:text-6xl xl:text-5xl lg:text-4xl md:text-3xl text-2xl font-semibold mb-3">
          Our <span style={{ color: "rgb(199,47,72)" }}>Features</span>
        </h3>
        <div className="our-services-card-container">
          {servicesData.map((service, index) => (
            <Link key={index} to="/book-an-appointment">
              <div className="our-services-card text-center sm:text-xl text-lg flex flex-col justify-center items-center">
                <div className="icon text-4xl mb-3">{service.icon}</div>
                <h5>{service.title}</h5>
                <p className="mt-2 text-center font-light sm:text-sm text-xs">{service.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurServices;
