import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = () => {
    const { token } = useAuth();
    // If a token exists, render the child route (Outlet), otherwise navigate to login.
    return token ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;