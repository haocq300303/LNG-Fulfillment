import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TITLES = {
  '/order/amazon': 'Orders',
};

const TitlePages = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = TITLES[pathname] || 'LNG System';
  }, [pathname]);
  return null;
};

export default TitlePages;
