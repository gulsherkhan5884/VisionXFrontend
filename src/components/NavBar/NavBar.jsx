import React, { useState, useEffect, useRef } from "react";
import "./NavBar.css";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link, useLocation, useNavigate } from "react-router-dom";

function NavBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [navbarBackground, setNavbarBackground] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const lastScrollY = useRef(0);

  // Routes where Login button should hide
  const noLoginRoutes = [
    "/admin-dashboard",
    "/observer-dashboard",
    "/operator-dashboard",
    "/user-info",
  ];

  useEffect(() => {
    const handleScroll = () => {
      setNavbarBackground(window.scrollY > 500);

      // Hide on scroll down, show on scroll up
      setShowNavbar(window.scrollY <= lastScrollY.current);
      lastScrollY.current = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll);
    setNavbarBackground(window.scrollY > 500);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  const handleLinkClick = () => setExpanded(false);

  // Close navbar when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (expanded && !e.target.closest(".navbar")) {
        setExpanded(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [expanded]);

  // ⭐ FRONTEND-ONLY LOGIN LOGIC
  const handleLoginRedirect = () => {
    navigate("/login");
  };

  return (
    <Navbar
      expand="lg"
      className={`the-navbar ${
        navbarBackground || location.pathname !== "/" ? "scrolled" : "transparent"
      } ${showNavbar ? "show" : "hide"}`}
      expanded={expanded}
      onToggle={() => setExpanded(!expanded)}
      style={{ padding: "20px 5vw", zIndex: 1000 }}
    >
      <div className="d-flex align-items-center w-100">
        <Navbar.Brand href="/" className="navbar-brand-custom d-flex align-items-center">
          <img
            src={require("../../assets/dro.gif")}
            alt="Mihawk Logo GIF"
            className="logo-gif"
          />
          <span className="mihawk-text">VisionX-SS</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" className="ms-auto" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto d-flex align-items-center">
            <Nav.Link
              as={Link}
              to="/"
              onClick={handleLinkClick}
              className={`px-3 ${location.pathname === "/" ? "active" : ""}`}
            >
              Home
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/services"
              onClick={handleLinkClick}
              className={`px-3 ${location.pathname === "/services" ? "active" : ""}`}
            >
              Services
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/book-an-appointment"
              onClick={handleLinkClick}
              className={`px-3 ${location.pathname === "/book-an-appointment" ? "active" : ""}`}
            >
              Appointment
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/contact-us"
              onClick={handleLinkClick}
              className={`px-3 ${location.pathname === "/contact-us" ? "active" : ""}`}
            >
              Contact Us
            </Nav.Link>

            {/* ⭐ FRONTEND-ONLY LOGIN BUTTON */}
            {!noLoginRoutes.includes(location.pathname) && (
              <Nav.Link as="button" onClick={handleLoginRedirect} className="px-3">
                <button className="btn gradient-button">Login</button>
              </Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </div>
    </Navbar>
  );
}

export default NavBar;
