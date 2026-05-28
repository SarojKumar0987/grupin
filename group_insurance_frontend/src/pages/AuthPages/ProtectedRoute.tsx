import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { USER_TOKEN } from '../../utils/siteConfig';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const location = useLocation();
  const token = localStorage.getItem(USER_TOKEN);

  if (!token) {
  return <Navigate to="/home" state={{ from: location }} replace />;
}

  return <>{children}</>;
};

export default ProtectedRoute;