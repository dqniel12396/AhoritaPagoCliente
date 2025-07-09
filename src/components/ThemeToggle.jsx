import React, { useEffect, useState } from "react";

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="fixed top-4 right-4 flex items-center space-x-3 ">
      <span className="text-sm text-gray-600 dark:text-gray-300">
        {darkMode ? "Modo Oscuro" : "Modo Claro"}
      </span>
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="relative w-14 h-7 flex items-center bg-gray-300 dark:bg-gray-700 rounded-full p-1 transition-all duration-300"
      >
        <div
          className={`w-5 h-5 bg-white dark:bg-yellow-400 rounded-full shadow-md transform transition-all duration-300 ${
            darkMode ? "translate-x-6" : "translate-x-0"
          }`}
        ></div>
      </button>
    </div>
  );
};

export default ThemeToggle;
