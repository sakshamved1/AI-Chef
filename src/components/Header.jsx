import cheflogo from "../images/mastercheflogo.png";
import { useState } from "react";

export default function Header({ darkMode, setDarkMode }) {
  // Language button feature
  const [language, setLanguage] = useState("English");
  return (
    // <div className="navbar">
    <div className={`navbar ${darkMode ? "dark" : "light"}`}>
      <img src={cheflogo} alt="cheflogo" />
      <h1>AI Chef</h1>

      <button
        className={`theme-switch ${darkMode ? "active" : ""}`}
        onClick={() => setDarkMode((prev) => !prev)}
      >
        <span className="slider">{darkMode ? "🌙" : "☀️"}</span>
      </button>
    </div>
  );
}
