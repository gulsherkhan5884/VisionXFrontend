import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Footer = () => {

  // Copy text + toast popup
  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    toast.success(`${text} copied to clipboard!`, {
      position: "top-center",
      autoClose: 2000,
      hideProgressBar: true,
      theme: "dark",
    });
  };

  const scrollToTop = () => window.scrollTo(0, 0);

  return (
    <div className="lp-footer py-14">

      {/* Logo + tagline */}
      <div className="footer-den-info">
        <img
          src={require("../../assets/dro.gif")}
          className="w-24 mb-2"
          alt=""
        />
        <p className="w-full mt-2">
          Eyes Above, Safety{" "}
          <span style={{ color: "rgb(199, 47, 72)" }}>Below</span>
        </p>
      </div>

      {/* Quick Links */}
      <div className="footer-links">
        <h5 className="font-medium mb-2" style={{ color: "rgb(199, 47, 72)" }}>
          Quick Links
        </h5>
        <Link to="/" onClick={scrollToTop}>Home</Link>
        <Link to="/services" onClick={scrollToTop}>Services</Link>
        <Link to="/book-an-appointment" onClick={scrollToTop}>Book An Appointment</Link>
        <Link to="/contact-us" onClick={scrollToTop}>Contact Us</Link>
        <Link to="/login" onClick={scrollToTop}>Login</Link>
      </div>

      {/* Contact / Social */}
      <div className="footer-follow-us">
        <h5 className="font-medium mb-2" style={{ color: "rgb(199, 47, 72)" }}>
          Follow Us
        </h5>

        <div>
          <div
            className="my-2 mt-3 text-sm cursor-pointer"
            onClick={() => handleCopy("contact@mihawk.com")}
          >
            <i className="fa-solid fa-envelope mr-1" style={{ color: "rgb(199, 47, 72)" }}></i>
            contact@visonx-ss.com
          </div>

          <div
            className="my-2 text-sm cursor-pointer"
            onClick={() => handleCopy("+92 318 9226269")}
          >
            <i className="fa-solid fa-phone mr-1" style={{ color: "rgb(199, 47, 72)" }}></i>
            +92 321 5211814
          </div>

          <div className="my-2 text-sm">
            <i className="fa-brands fa-linkedin mr-1" style={{ color: "rgb(199, 47, 72)" }}></i>
            <a
              href="https://www.linkedin.com/company"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "white" }}
            >
              VisonX-SS
            </a>
          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default Footer;
