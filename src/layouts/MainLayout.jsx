import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(true);

  const toggleSidebar = () => {
    setCollapsed((prev) => !prev);
  };
  return (
    <div>
      <main>
        <Header />
        <div className="flex">
          <Sidebar collapsed={collapsed} toggleSidebar={toggleSidebar} />
          <Outlet context={{ collapsed }} />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
