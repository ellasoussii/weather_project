import React from "react";
import "../styles/card.css";

export default function WeatherCard({ city, temperature, icon, description }) {
  return (
    <div className='weather-card'> 
      <div className="weather-info">
        <div>
          <h3>{city}</h3>
          <p className="temperature">{temperature}C</p>
        </div>
        <div className="icon-container">
          <img src={icon} alt="icône météo" />
          <p className="description">{description}</p>
        </div>
      </div>
    </div>
  );
}
