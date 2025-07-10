import React from 'react';
import ThemeToggle from '../ThemeToggle';

const Header = () => {
  return (
    <header className="bg-surface text-text-base p-4 flex justify-between items-center border-b border-border-color shadow-sm">
      <h1 className="text-2xl font-bold text-primary">⚡ AhoritaPago ⚡</h1>
      <ThemeToggle />
    </header>
  );
};

export default Header;