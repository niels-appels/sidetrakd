import { useEffect, useState } from "react";
import "./ThemeToggle.css";

const THEME_KEY = "sidetrakd-theme";

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);

    if (savedTheme === null) return "light";
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;

    console.warn("Saved theme is invalid; using light mode.");
  } catch (error) {
    console.error("Could not read the saved theme.", error);
  }

  return "light";
}

function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function handleToggle() {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);

    try {
      localStorage.setItem(THEME_KEY, nextTheme);
    } catch (error) {
      console.error("Could not save the selected theme.", error);
    }
  }

  const label = `Switch to ${theme === "light" ? "dark" : "light"} mode`;

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={handleToggle}
      aria-label={label}
      title={label}
    />
  );
}

export default ThemeToggle;
