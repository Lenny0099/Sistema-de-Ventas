import { Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const isAuthenticated = !!token;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // EL RETURN DEBE ESTAR AQUÍ ADENTRO
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar /> 
      <main style={{ flex: 1, marginLeft: '260px', padding: '2rem', backgroundColor: '#f8fafc', minHeight: '100vh' }}>
        {children}
      </main>
    </div>
  );
};

export default ProtectedRoute;