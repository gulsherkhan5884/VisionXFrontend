import React from 'react';
import './VMV.css';

const vmvData = [
  {
    title: "Our Vision",
    content: [
      "To redefine surveillance with VisionX-SS’s cutting-edge cameras, providing real-time monitoring and instant alerts for enhanced security.",
      "We aim to create a future where cameras proactively detect and respond to threats, ensuring safety with precision and speed."
    ],
    highlight: false
  },
  {
    title: "Our Value",
    content: [
      "To lead with a commitment to excellence, continuously innovating our camera surveillance technology for maximum impact in real-time security management.",
      "We believe in a world where precision, reliability, and safety intersect, creating smarter, safer environments that can act instantly to threats and protect what matters most."
    ],
    highlight: true
  },
  {
    title: "Our Mission",
    content: [
      "To lead the way in camera surveillance technology, transforming security operations with real-time, automated threat detection and rapid response systems.",
      "We envision a world where camera provide not just monitoring, but immediate action, creating a safer, more responsive environment for businesses and communities."
    ],
    highlight: true
  }
];

const VMV = () => {
  return (
    <div className='vmv-container'>
      {vmvData.map((section, index) => (
        <div key={index} className={`vmv-section ${section.title.toLowerCase().replace(' ', '-')}`}>
          <h5
            className='text-2xl font-bold'
            style={{
              color: section.highlight ? "rgb(199, 47, 72)" : "#fff",
              textShadow: "2px 4px 10px rgba(0, 0, 0, 0.6)"
            }}
          >
            {section.title}
          </h5>
          {section.content.map((paragraph, idx) => (
            <p key={idx} className='text-xl mt-4 font-light'>{paragraph}</p>
          ))}
        </div>
      ))}
    </div>
  );
};

export default VMV;