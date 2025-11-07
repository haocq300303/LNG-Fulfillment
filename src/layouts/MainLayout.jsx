import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import { Button } from 'antd'; // 1. Import Button và Icons
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import { dataColors } from '../utils/dataColor';

const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false); 

  const SIDEBAR_WIDTH = 250;
  const SIDEBAR_WIDTH_COLLAPSED = 80;

  const toggleSidebar = () => {
    setCollapsed((prev) => !prev);
  };

  const currentSidebarWidth = collapsed ? SIDEBAR_WIDTH_COLLAPSED : SIDEBAR_WIDTH;

  return (
    <div className="min-h-screen">
      <Header /> 
      
      <Sidebar 
        collapsed={collapsed} 
        width={currentSidebarWidth} 
      />

      <button
        onClick={toggleSidebar}
        className={`fixed flex items-center justify-center rounded-full shadow p-3 bg-white cursor-pointer border-1 border-[${dataColors.default} transition-all duration-300`}
        style={{
          top: '76px', // 60px Header + 16px
          zIndex: 99,
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          left: currentSidebarWidth,
          transform: 'translateX(-50%)', 
          color:dataColors.default
        }}
      >
        {collapsed ? <LuChevronRight size={16} color='black' /> : <LuChevronLeft size={16} color='black'/>}
      </button>

      <main>
        <div 
          className="relative transition-all duration-200"
          style={{
            paddingTop: '60px',
            marginLeft: currentSidebarWidth, 
          }}
        >
          <div className="p-8 md:p-6">
            <Outlet context={{ collapsed }} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default MainLayout;