import { useState, useEffect } from "react";
import "../styles/Header.css";


export default function Header() {
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    // Mettre à jour la date une fois par jour (pas besoin de chaque seconde)
    const timer = setInterval(() => {
      setDate(new Date());
    }, 86400000); // 24h en millisecondes

    return () => clearInterval(timer);
  }, []);

  // Format abrégé : 27 oct. 2025
  const options = { day: "numeric", month: "short", year: "numeric" };
  const dateFormatee = date
    .toLocaleDateString("fr-FR", options)
    .replace(".", "."); // garde le point abréviatif

  return (
    <div>

    <div className="header">
      <img
        src="assets/weather-icon.png"
        alt="image-weather"
        className="header-img"
      />
      <h1 className="header-title">My Weather App</h1>
      <h2 className="header-date">{dateFormatee}</h2>
    </div></div>
  );
}
