import React from 'react';
import { Layout, Menu, ConfigProvider } from 'antd';
import { useLocation, useNavigate } from 'react-router-dom';
import { menuItems } from '../utils/menuConfig'; // 1. Import cấu trúc menu mới

const { Sider } = Layout;

const findOpenKeys = (path, items) => {
  for (const item of items) {
    if (item.children) {
      const foundChild = item.children.find(child => 
        child.key === path || 
        (child.children && child.children.some(gChild => gChild.key === path))
      );
      if (foundChild) {
        return [item.key]; 
      }
    }
  }
  return [];
};

const Sidebar = ({ collapsed, width }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const currentPath = location.pathname;

  const selectedKeys = [currentPath];
  const defaultOpenKeys = findOpenKeys(currentPath, menuItems);

  const onMenuClick = (e) => {
    navigate(e.key); // Chuyển trang khi click
  };

  return (
    <ConfigProvider
      theme={{
        components: {
          Menu: {
            itemSelectedBg: '#f0f2f5', // Nền xám nhạt khi chọn
            itemSelectedColor: '#000000', // Chữ đen khi chọn
          },
        },
      }}
    >
      <Sider
        theme="light" 
        width={width} 
        collapsible
        collapsed={collapsed}
        trigger={null} 
        style={{
          overflow: 'auto',
          height: 'calc(100vh - 60px)', 
          position: 'fixed',
          left: 0,
          top: '60px', 
          bottom: 0,
          zIndex: 40,
          borderRight: '1px solid #f0f0f0',
        }}
      >
        <Menu
          mode="inline"
          selectedKeys={selectedKeys}
          defaultOpenKeys={defaultOpenKeys}
          items={menuItems} 
          onClick={onMenuClick}
          style={{ height: '100%', borderRight: 0 }}
        />
      </Sider>
    </ConfigProvider>
  );
};

export default Sidebar;