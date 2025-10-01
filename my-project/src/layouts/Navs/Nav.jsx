import React from "react";
import { NavLink } from "react-router-dom";

export default function Nav({ theme, setTheme }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-800/80 backdrop-blur border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-blue-600 dark:text-blue-400">
          Portfólio Enzo
        </h1>

        <div className="flex items-center gap-6 text-sm">
          <NavLink to="/" className={({ isActive }) =>
            `hover:text-blue-600 transition ${isActive ? "text-blue-600 dark:text-blue-400 font-medium" : ""}`}>
            Home
          </NavLink>

          <NavLink to="/about" className={({ isActive }) =>
            `hover:text-blue-600 transition ${isActive ? "text-blue-600 dark:text-blue-400 font-medium" : ""}`}>
            Sobre
          </NavLink>

          <NavLink to="/projects" className={({ isActive }) =>
            `hover:text-blue-600 transition ${isActive ? "text-blue-600 dark:text-blue-400 font-medium" : ""}`}>
            Projetos
          </NavLink>

          <NavLink to="/contato" className={({ isActive }) =>
            `hover:text-blue-600 transition ${isActive ? "text-blue-600 dark:text-blue-400 font-medium" : ""}`}>
            Contato
          </NavLink>

          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="px-3 py-1.5 rounded-lg bg-gray-200 dark:bg-gray-700 hover:opacity-80 transition"
          >
            {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
          </button>
        </div>
      </div>
    </nav>
  );
}
