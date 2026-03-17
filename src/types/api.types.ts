// Tipos alineados con las respuestas reales del backend NestJS (proyect-justme)

// ── Auth ──────────────────────────────────────────────────────────────────────
export interface RoleDto {
  id: number;
  name: string;
  description: string;
}

export interface AuthUserDto {
  id: number;
  name: string;
  lastName: string;
  email: string;
  phone: string | null;
  avatar: string | null;
  loyaltyPoints: number;
  isActive: boolean;
  roles: RoleDto[];
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  user: AuthUserDto;
}

export interface RegisterPayload {
  name: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
  docType?: string;
  docNumber?: string;
}

// ── Professionals ──────────────────────────────────────────────────────────────
export interface ProfessionalDto {
  id: number;
  bio: string;
  specialties: string[];
  rating: number;
  totalReviews: number;
  isVerified: boolean;
  latitude: number;
  longitude: number;
  address: string;
  user: AuthUserDto;
}

// ── Bookings ───────────────────────────────────────────────────────────────────
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface BookingDto {
  id: number;
  status: BookingStatus;
  scheduledAt: string;
  notes: string;
  price: number;
  professional: ProfessionalDto;
  user: AuthUserDto;
}

// ── Reviews ────────────────────────────────────────────────────────────────────
export interface ReviewDto {
  id: number;
  rating: number;
  comment: string;
  createdAt: string;
  user: Pick<AuthUserDto, 'id' | 'name' | 'lastName' | 'avatar'>;
}

// ── Admin Stats ─────────────────────────────────────────────────────────────────
export interface AdminStatsDto {
  totalUsers: number;
  totalProfessionals: number;
  totalBookings: number;
  totalRevenue: number;
}

// ── Wallet ─────────────────────────────────────────────────────────────────────
export interface WalletDto {
  id: number;
  balance: number;
  transactions: WalletTransactionDto[];
}

export interface WalletTransactionDto {
  id: number;
  type: string;
  amount: number;
  description: string;
  createdAt: string;
}

// ── Notifications ──────────────────────────────────────────────────────────────
export interface NotificationDto {
  id: number;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

// ── API Error ──────────────────────────────────────────────────────────────────
export interface ApiError {
  message: string;
  error: string;
  statusCode: number;
}
