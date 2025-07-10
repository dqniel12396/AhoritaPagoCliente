import React from 'react';

const Button = ({ children, onClick, type = 'button', disabled = false, className = '' }) => {
  return (
    <button
      onClick={onClick}
      type={type}
      disabled={disabled}
      className={`
        px-6 py-3 font-bold rounded-lg
        transition-all duration-300 border-2
        
        /* === MODO CLARO === */
        /* Fondo transparente, borde y texto del color primario */
        bg-transparent text-light-primary border-light-primary
        /* Al pasar el mouse: se rellena de color primario y el texto se vuelve blanco */
        hover:bg-light-primary 
        
        /* === MODO OSCURO === */
        /* Fondo cyan, texto oscuro y sin borde visible */
        dark:bg-dark-primary dark:text-dark-background dark:border-dark-primary
        /* Al pasar el mouse: cambia al color de acento */
        dark:hover:bg-dark-accent

        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-light-accent dark:focus:ring-dark-accent
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;