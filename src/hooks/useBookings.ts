import { useState, useEffect } from 'react';
import api from '../services/api';
import type { BookingDto } from '../types/api.types';

interface UseBookingsResult {
  bookings: BookingDto[];
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

export function useBookings(): UseBookingsResult {
  const [bookings, setBookings] = useState<BookingDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    async function fetch() {
      setLoading(true);
      try {
        const res = await api.get<BookingDto[]>('/bookings');
        setBookings(Array.isArray(res.data) ? res.data : []);
      } catch (err: any) {
        setError(err?.response?.data?.message || 'No se pudieron cargar las reservas.');
      } finally {
        setLoading(false);
      }
    }
    fetch();
  }, [tick]);

  const refresh = () => setTick((t) => t + 1);

  return { bookings, loading, error, refresh };
}
