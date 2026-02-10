import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const [dark, setDark] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const isDark = savedTheme === "dark";
    setDark(isDark);
    document.body.classList.toggle("dark", isDark);
  }, []);

  function toggleTheme() {
    setDark((prev) => {
      const next = !prev;
      localStorage.setItem("theme", next ? "dark" : "light");
      document.body.classList.toggle("dark", next);
      return next;
    });
  }

  return (
    <header className="header">
      <div className="container header-inner">
        <h2 className="brand">
          <Link to="/" aria-label="Go to home">
            Where in the world?
          </Link>
        </h2>

        <button className="button" onClick={toggleTheme} type="button">
          {dark ? "  Light Mode" : " Dark Mode"}
        </button>
      </div>
    </header>
  );
}
