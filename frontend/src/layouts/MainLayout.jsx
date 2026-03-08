import React from 'react';
import { Outlet } from 'react-router-dom';
import SideMenu from '../components/SideMenu';
import './MainLayout.css';

function MainLayout() {
  return (
    <div className="main-layout-container">
      <SideMenu />
      <main className="content-area">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;