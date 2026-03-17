import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { Tabs, Card, Avatar, Badge, Button } from '../../components/ui';
import { useBookings } from '../../hooks/useBookings';
import './Appointments.css';

export default function Appointments() {
  const [activeTab, setActiveTab] = useState('upcoming');
  const { bookings, loading } = useBookings();

  const upcoming = bookings.filter(b => b.status === 'pending' || b.status === 'confirmed');
  const past = bookings.filter(b => b.status === 'completed' || b.status === 'cancelled');
  const list = activeTab === 'upcoming' ? upcoming : past;

  const statusColors: Record<string, 'primary' | 'success' | 'warning' | 'error'> = {
    pending: 'warning', confirmed: 'primary', completed: 'success', cancelled: 'error',
  };

  if (loading) {
    return (
      <div className="appointments-page" style={{ display: 'flex', justifyContent: 'center', padding: '60px 0' }}>
        <div className="spinner" style={{ width: 40, height: 40, border: '3px solid var(--primary-200)', borderTopColor: 'var(--primary-500)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      </div>
    );
  }

  return (
    <div className="appointments-page">
      <h1>My Appointments</h1>
      <Tabs tabs={[{ id: 'upcoming', label: `Upcoming (${upcoming.length})` }, { id: 'past', label: `Past (${past.length})` }]} onChange={setActiveTab} />

      <div className="appointments-list">
        {list.length === 0 ? (
          <div className="empty-state"><Calendar size={48} /><p>No {activeTab} appointments</p></div>
        ) : (list.map((b, i) => {
          // Campos del backend (BookingDto)
          const proName = b.professional
            ? `${b.professional.user?.name ?? ''} ${b.professional.user?.lastName ?? ''}`.trim()
            : 'Professional';
          const proAvatar = b.professional?.user?.avatar ?? undefined;
          const scheduledAt = new Date(b.scheduledAt);

          return (
            <motion.div key={b.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <Card variant="default" padding="md" hover className="appointment-card">
                <div className="appt-top">
                  <Avatar src={proAvatar} name={proName} size="md" />
                  <div className="appt-info">
                    <h3>{proName}</h3>
                    <p className="appt-service">{b.notes || 'Beauty service'}</p>
                  </div>
                  <Badge variant={statusColors[b.status]} size="md">{b.status}</Badge>
                </div>
                <div className="appt-details">
                  <span><Calendar size={14} /> {scheduledAt.toLocaleDateString('es', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                  <span><Clock size={14} /> {scheduledAt.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })}</span>
                  <span><MapPin size={14} /> {b.professional?.address ?? 'A coordinar'}</span>
                </div>
                <div className="appt-bottom">
                  <span className="appt-price">${b.price}</span>
                  {(b.status === 'pending' || b.status === 'confirmed') && (
                    <div className="appt-actions">
                      <Button size="sm" variant="ghost">Reagendar</Button>
                      <Button size="sm" variant="danger">Cancelar</Button>
                    </div>
                  )}
                  {b.status === 'completed' && <Button size="sm" variant="secondary">Dejar Reseña</Button>}
                </div>
              </Card>
            </motion.div>
          );
        }))}
      </div>
    </div>
  );
}
