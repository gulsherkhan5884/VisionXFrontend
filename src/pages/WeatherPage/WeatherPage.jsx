import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Icon } from "leaflet";
import "leaflet/dist/leaflet.css";
import Sidebar from "../../components/Sidebar/Sidebar";
import Footer from "../../components/Footer/Footer";
import "./Weather.css";

// Custom marker icon
const customIcon = new Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/128/684/684908.png",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40],
});

// Dummy weather data
const dummyWeather = {
  location: { name: "London", country: "UK" },
  current: {
    temp_c: 22,
    humidity: 60,
    wind_kph: 15,
    feelslike_c: 24,
    condition: { text: "Sunny" },
  },
};

const WeatherComponent = () => {
  const [position, setPosition] = useState([51.5074, -0.1278]); // Default to London
  const [weather, setWeather] = useState(dummyWeather);
  const [showDetails, setShowDetails] = useState(false);

  // Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setPosition([latitude, longitude]);
          // Here you could update weather to dummy for this location if needed
        },
        (err) => {
          console.error("Geolocation Error:", err);
        },
        { enableHighAccuracy: true, maximumAge: 10000 }
      );
    }
  }, []);

  const toggleDetails = () => setShowDetails(!showDetails);

  return (
    <div style={{ display: "flex", height: "120vh" }}>
      <Sidebar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ flex: 1, position: "relative", padding: "10px" }}>
          <MapContainer
            center={position}
            zoom={12}
            style={{ height: "120vh", width: "100%", zIndex: 0 }}
            className="leaflet-container"
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={position} icon={customIcon}>
              <Popup>
                <div className="weather-popup">
                  <h3 style={{ color: "red", fontSize: "18px", marginBottom: "5px" }}>
                    {weather.location.name}, {weather.location.country}
                  </h3>
                  <p style={{ fontSize: "16px", fontWeight: "bold", color: "#FFD700" }}>
                    🌡 {weather.current.temp_c}°C
                  </p>
                  <p style={{ fontSize: "14px", color: "#B0B0B0" }}>
                    {weather.current.condition.text}
                  </p>
                </div>
              </Popup>
            </Marker>
          </MapContainer>

          {/* Weather Panel */}
          {weather && (
            <div className="weather-panel" onClick={toggleDetails}>
              <h3>{weather.location.name}</h3>
              <p>🌡 {weather.current.temp_c}°C</p>
              <p>{weather.current.condition.text}</p>
            </div>
          )}

          {/* Detailed Weather Modal */}
          {showDetails && weather && (
            <div className="weather-modal">
              <div className="modal-content">
                <h3>{weather.location.name}, {weather.location.country}</h3>
                <p>🌡 Temperature: {weather.current.temp_c}°C</p>
                <p>💧 Humidity: {weather.current.humidity}%</p>
                <p>🌬 Wind: {weather.current.wind_kph} km/h</p>
                <p>🌞 Feels Like: {weather.current.feelslike_c}°C</p>
                <p>☁ Condition: {weather.current.condition.text}</p>
                <button onClick={toggleDetails}>Close</button>
              </div>
            </div>
          )}
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default WeatherComponent;