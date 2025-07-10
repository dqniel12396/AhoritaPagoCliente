import React from 'react';
import Header from './layout/Header';
import Sidebar from './layout/Sidebar';
const Layout = ({ children }) => {
  return (
    <div className="flex h-screen bg-background text-text">
      <Sidebar />
     
      <div className="flex flex-col flex-grow">
        <Header />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
