import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MapPage from './pages/MapPage';
import RidesPage from './pages/RidesPage';
import HelpPage from './pages/HelpPage';

import AccountPage from './pages/AccountPage'; 

import MainLayout from './layouts/MainLayout';
import useAuthStore from './store/authStore';

function App() {
    const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                <Route path="/app" element={isLoggedIn ? <MainLayout /> : <Navigate to="/login" replace />}>
                    <Route index element={<Navigate to="find-ride" replace />} />
                    
                    <Route path="find-ride" element={<MapPage />} />
                    <Route path="account" element={<AccountPage />} />
                    <Route path="rides" element={<RidesPage />} />
                    <Route path="help" element={<HelpPage />} />
                </Route>

                <Route path="*" element={<Navigate to={isLoggedIn ? "/app" : "/login"} replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;