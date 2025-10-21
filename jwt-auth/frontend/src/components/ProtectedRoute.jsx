import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () =>{
    const token = localStorage.getItem('access_token');
    
    // If there's a token, render the child routes (which will be our Dashboard)
  // Otherwise, redirect to the login page

    return token? <Outlet/> : <Navigate to="/login"/>
};

export default ProtectedRoute;