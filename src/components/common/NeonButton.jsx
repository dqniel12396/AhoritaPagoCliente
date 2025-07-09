import React from "react";

const NeonButton = ({ children, onClick }) => {
  return (
    <div className="relative p-[3px] rounded-lg transition-all duration-300 bg-gradient-to-r from-blue-500 to-pink-500 hover:shadow-[0_0_20px_rgba(3,169,244,0.6)]">
      <button
        onClick={onClick}
        className="relative z-10 w-full px-6 py-3 text-lg font-semibold text-white bg-black rounded-lg shadow-md hover:shadow-lg focus:outline-none"
      >
        {children}
      </button>
      <div className="absolute inset-0 rounded-lg blur-none transition-all duration-300 hover:blur-[1.2em]"></div>
    </div>
  );
};

export default NeonButton;
