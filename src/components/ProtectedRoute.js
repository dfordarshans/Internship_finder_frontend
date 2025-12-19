import { useEffect } from 'react';

const ProtectedRoute = ({ children, requiredRole = null }) => {
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    const userRole = localStorage.getItem('userRole');
    
    if (!isAuthenticated) {
      window.location.href = '/login';
      return;
    }
    
    if (requiredRole && userRole !== requiredRole) {
      window.location.href = '/login';
      return;
    }
  }, [requiredRole]);

  const isAuthenticated = localStorage.getItem('isAuthenticated');
  const userRole = localStorage.getItem('userRole');
  
  if (!isAuthenticated) {
    return null;
  }
  
  if (requiredRole && userRole !== requiredRole) {
    return null;
  }

  return children;
};

export default ProtectedRoute;