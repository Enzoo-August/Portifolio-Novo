import React, { useEffect, useState } from "react";
import Nav from "./layouts/Navs/Nav";
import { Outlet } from "react-router-dom";

export default function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen transition-colors duration-500">
      <Nav theme={theme} setTheme={setTheme} />
      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  );
}
