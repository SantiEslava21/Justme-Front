import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

interface ProtectedRouteProps {
  allowedRoles?: ('user' | 'professional' | 'admin')[];
}

/**
 * Protege rutas que requieren sesión activa.
 * Si el usuario no está autenticado → redirige a /login.
 * Si tiene un rol diferente al requerido → redirige a su dashboard.
 */
export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { isAuthenticated, role } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && role && !allowedRoles.includes(role)) {
    // Redirigir al dashboard correcto según el rol del usuario
    if (role === 'admin') return <Navigate to="/admin" replace />;
    if (role === 'professional') return <Navigate to="/professional" replace />;
    return <Navigate to="/user" replace />;
  }

  return <Outlet />;
}
