import React from 'react';

const Sidebar = ({ collapsed }) => {
  return (
    <aside
      className={`mt-[60px] fixed left-0 right-0 top-0 z-50 transition-all duration-300 shadow-sm w-full border-r-1 border-r-[#eee] md:bottom-0 md:right-auto md:h-svh ${
        collapsed ? 'md:w-64' : 'md:w-13.5'
      }`}
    >
      sidebar
    </aside>
  );
};

export default Sidebar;
