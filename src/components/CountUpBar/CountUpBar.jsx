import React, { useState } from "react";
import "./CountUpBar.css";
import CountUp from "react-countup";
import ScrollTrigger from "react-scroll-trigger";

const CountUpBar = () => {
  const [counterOn, setCounterOn] = useState(false);

  return (
    <ScrollTrigger
      onEnter={() => setCounterOn(true)}
      onExit={() => setCounterOn(false)}
    >
      <div className="countup-container flex justify-evenly items-center md:flex-row flex-col">

        {/* Active Drones */}
        <div className="countup-item flex flex-col justify-center items-center">
          {counterOn && (
            <p className="countup-value text-2xl font-medium">
              <CountUp start={0} end={10} duration={4} />+
            </p>
          )}
          <p className="countup-label text-base font-light">Active Cameras</p>
        </div>

        <div className="countup-separator md:w-[1px] md:h-[40px] w-[40px] h-[1px]" />

        {/* Alerts Generated */}
        <div className="countup-item flex flex-col justify-center items-center">
          {counterOn && (
            <p className="countup-value text-2xl font-medium">
              <CountUp start={0} end={453} duration={4} />
            </p>
          )}
          <p className="countup-label text-base font-light">Alerts Generated</p>
        </div>

        <div className="countup-separator md:w-[1px] md:h-[40px] w-[40px] h-[1px]" />

        {/* Monitoring Hours */}
        <div className="countup-item flex flex-col justify-center items-center">
          {counterOn && (
            <p className="countup-value text-2xl font-medium">
              <CountUp start={0} end={7454} duration={4} />
            </p>
          )}
          <p className="countup-label text-base font-light">Monitoring Hours</p>
        </div>

        <div className="countup-separator md:w-[1px] md:h-[40px] w-[40px] h-[1px]" />

        {/* Returning Clients */}
        <div className="countup-item flex flex-col justify-center items-center">
          {counterOn && (
            <p className="countup-value text-2xl font-medium">
              <CountUp start={0} end={125} duration={4} />
            </p>
          )}
          <p className="countup-label text-base font-light">Returning Clients</p>
        </div>

      </div>
    </ScrollTrigger>
  );
};

export default CountUpBar;
