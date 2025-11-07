// src/components/Header.jsx
import React from 'react';
import { Layout, Space, Typography, Avatar, Badge, Select, Dropdown, Menu } from 'antd';
import { BiBell } from 'react-icons/bi';
import { LuChevronDown, LuWallet } from 'react-icons/lu';
import logo from '../assets/LNG.png';

// 1. Import các hook cần thiết
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';

const { Header: AntHeader } = Layout;
const { Text } = Typography;
const { Option } = Select;

const Header = () => {
  // 2. Lấy hàm t (translate) và i18n (để điều khiển)
  // Chỉ định các namespace bạn cần dùng: 'common' và 'header'
  const { t, i18n } = useTranslation(['common', 'header']);
  const { logout } = useAuth(); // Lấy hàm logout

  // Xử lý khi click menu user
  const handleUserMenuClick = ({ key }) => {
    if (key === 'logout') {
      logout(); // Gọi logout nếu key là 'logout'
    }
  };

  // 3. Dịch các mục trong userMenu
  const userMenu = (
    <Menu
      onClick={handleUserMenuClick}
      items={[
        { key: 'profile', label: t('profile') }, // Dịch 'Hồ sơ'
        { key: 'settings', label: t('settings') }, // Dịch 'Cài đặt'
        { key: '3', type: 'divider' },
        { key: 'logout', label: t('logout'), danger: true }, // Dịch 'Đăng xuất'
      ]}
    />
  );

  // Xử lý khi đổi ngôn ngữ
  const handleLanguageChange = (value) => {
    i18n.changeLanguage(value); // Đổi ngôn ngữ (vd: 'en', 'vi')
  };

  return (
    <AntHeader
      className="fixed top-0 right-0 left-0 z-50 transition-all duration-300"
      style={{
        height: '60px',
        padding: '0 24px',
        background: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 1px 4px rgba(0,21,41,.08)',
      }}
    >
      <img src={logo} alt="LNG Logo" className="h-18" />

      {/* Bên phải: Thông tin User */}
      <Space size="middle" align="center">
        {/* Balance */}
        <Space size="small">
          <LuWallet size={18} className="text-gray-600" />
          {/* 4. Dịch các từ "Balance" và "Unpaid" */}
          <Text className="text-gray-600">{t('header:balance')}</Text>
          <Text className="font-semibold">$0.00</Text>
        </Space>
        {/* Unpaid */}
        <Space size="small">
          <Text className="text-gray-600">{t('header:unpaid')}</Text>
          <Text className="font-semibold">$0.00</Text>
        </Space>
        
        <Select 
          defaultValue="utc7" 
          bordered={false}
          suffixIcon={<LuChevronDown size={14} />}
        >
          <Option value="utc7">(UTC +07:00)</Option>
        </Select>

        <Select
          value={i18n.language.split('-')[0]} 
          onChange={handleLanguageChange}
          bordered={false}
          style={{ width: 60 }}
          suffixIcon={<LuChevronDown size={14} />}
        >
          <Option value="en">
            <img
              alt="American"
              src="http://purecatamphetamine.github.io/country-flag-icons/3x2/US.svg"
            />
          </Option>
          <Option value="vi"> 
            <img
              alt="VietNamese"
              src="http://purecatamphetamine.github.io/country-flag-icons/3x2/VN.svg"
            />
          </Option>
        </Select>

        <Badge count={13} size="small">
          <Avatar
            icon={<BiBell size={20} />}
            className="flex items-center justify-center cursor-pointer"
            style={{ backgroundColor: 'transparent', color: '#555' }}
          />
        </Badge>
        
        <Dropdown overlay={userMenu} trigger={['click']}>
          <Space className="cursor-pointer">
            <Avatar style={{ backgroundColor: '#fde3cf', color: '#f56a00' }}>T</Avatar>
            <Text className="font-semibold">TAN NGUYEN...</Text>
            <LuChevronDown size={14} />
          </Space>
        </Dropdown>
      </Space>
    </AntHeader>
  );
};

export default Header;