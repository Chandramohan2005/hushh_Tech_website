// src/components/MobileBottomNav.tsx
// Mobile bottom navigation with 4 tabs matching the exact design reference
// Active tab has blue circular background behind icon

import React from 'react';
import { useLocation } from 'react-router-dom';
import HushhTechFooter from './hushh-tech-footer/HushhTechFooter';


// Pages where bottom nav should be hidden
const hiddenOnPages = [
  '/onboarding',
  '/login',
  '/signup',
  '/auth',
  '/kyc-flow',
  '/kyc-demo',
  '/a2a-playground',
  '/hushh-user-profile', // Hide nav on profile page for better UX (like onboarding)
];

const MobileBottomNav: React.FC = () => {
  const location = useLocation();

  // Check if current page should hide the nav
  const shouldHideNav = hiddenOnPages.some(page => 
    location.pathname.toLowerCase().startsWith(page.toLowerCase())
  );

  // Check if we're on a full-screen community post
  const isFullScreenPost = location.pathname.startsWith('/community/') && 
    location.pathname !== '/community';

  if (shouldHideNav || isFullScreenPost) {
    return null;
  }

  return <HushhTechFooter />;
};

export default MobileBottomNav;
