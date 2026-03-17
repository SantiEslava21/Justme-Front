import { motion } from 'framer-motion';
import { Camera, MapPin, Heart, CreditCard, Star, Edit3, LogOut } from 'lucide-react';
import { Card, Avatar, Button, Badge } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './UserProfile.css';

export default function UserProfile() {
  const { user, logout, role } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const displayName = user ? `${user.name} ${user.lastName ?? ''}`.trim() : 'Usuario';

  return (
    <div className="user-profile-page">
      {/* Profile Header */}
      <motion.div className="profile-header" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="profile-avatar-wrap">
          <Avatar src={user?.avatar ?? undefined} name={displayName} size="xl" />
          <button className="avatar-edit"><Camera size={14} /></button>
        </div>
        <h1>{displayName}</h1>
        <p className="profile-email">{user?.email}</p>
        <p className="profile-phone">{user?.phone ?? 'Sin teléfono registrado'}</p>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <Button variant="secondary" size="sm" icon={<Edit3 size={14} />}>Editar Perfil</Button>
          <Button variant="ghost" size="sm" icon={<LogOut size={14} />} onClick={handleLogout}>Cerrar Sesión</Button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="profile-stats">
        <div className="stat-item"><span className="stat-val">{user?.loyaltyPoints ?? 0}</span><span className="stat-label">Puntos</span></div>
        <div className="stat-item"><span className="stat-val">{user?.roles?.length ?? 0}</span><span className="stat-label">Roles</span></div>
        <div className="stat-item"><span className="stat-val">{user?.isActive ? '✓' : '✗'}</span><span className="stat-label">Estado</span></div>
      </div>

      {/* Roles del usuario */}
      <section className="profile-section">
        <h2><MapPin size={18} /> Mis Roles</h2>
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          {user?.roles?.map((r) => (
            <Badge key={r.id} variant="primary" size="md">{r.name}</Badge>
          ))}
        </div>
      </section>

      {/* Acceso rápido */}
      <section className="profile-section">
        <h2><Heart size={18} /> Acceso Rápido</h2>
        <div className="favorites-list">
          {role === 'professional' && (
            <Card variant="default" padding="sm" hover className="fav-card" onClick={() => navigate('/professional')}>
              <div className="fav-info">
                <p className="fav-name">Dashboard Profesional</p>
                <p className="fav-svc">Gestiona tus servicios y reservas</p>
              </div>
              <Star size={13} fill="#fbbf24" color="#fbbf24" />
            </Card>
          )}
          <Card variant="default" padding="sm" hover className="fav-card" onClick={() => navigate('/user/appointments')}>
            <div className="fav-info">
              <p className="fav-name">Mis Citas</p>
              <p className="fav-svc">Ver reservas pendientes y completadas</p>
            </div>
            <CreditCard size={13} color="var(--primary-500)" />
          </Card>
        </div>
      </section>
    </div>
  );
}
