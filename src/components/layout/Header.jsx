import React from 'react';
import ThemeToggle from '../ThemeToggle';

const Header = () => {
  return (
    <header className="bg-background text-text p-6 flex justify-between items-center shadow-md">
      <h1 className="text-3xl font-bold text-cyberpink">⚡ Cyber Bank ⚡</h1>
      <ThemeToggle />
    </header>
  );
};

export default Header;
