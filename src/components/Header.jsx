import React, { useState, useEffect, useContext } from "react";
import { ThemeContext } from "../ThemeContext";

export default function Header(props) {
  const { theme, setTheme } = useContext(ThemeContext);
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    window.addEventListener("resize", () => setWidth(window.innerWidth));
  }, []);

  return (
    <header className="header">
      <h1>{width < 600 ? "Team" : "Team Directory"}</h1>
      <span className="muted">{props.count} users</span>
      <div
        className="theme-toggle"
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      >
        {theme === "light" ? "🌙" : "☀️"}
      </div>
    </header>
  );
}
