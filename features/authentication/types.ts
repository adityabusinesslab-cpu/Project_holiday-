import { UserRole } from '@/types/database.types';

export interface AdminUser {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  avatar_url?: string | null;
}

export interface AuthState {
  user: AdminUser | null;
  isLoading: boolean;
  error: string | null;
}
