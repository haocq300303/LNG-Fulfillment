import React from 'react';

const Header = () => {
  return (
    <div className={`fixed top-0 right-0 left-0 z-50 bg-white transition-all duration-300`}>
      <div className="h-[60px] gap-4 bg-background p-4 md:px-8 shadow-sm sticky top-0 flex items-center justify-between">
        <h1 className="text-2xl !mb-0" style={{ color: 'black' }}>
          Header
        </h1>
      </div>
    </div>
  );
};

export default Header;
