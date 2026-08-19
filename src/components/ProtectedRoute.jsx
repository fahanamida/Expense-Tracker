import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { getCurrentUser } from '../utils/localStorage';

const ProtectedRoute = ({ children }) => {
  const currentUser = getCurrentUser();
  const location = useLocation();

  if (!currentUser) {
    // Redirect to login page and preserve target location
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
