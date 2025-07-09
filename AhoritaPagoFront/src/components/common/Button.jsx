import React from 'react';

const Button = ({ children, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="bg-primary hover:bg-accent text-background py-2 px-4 rounded"
    >
      {children}
    </button>
  );
};

export default Button;
