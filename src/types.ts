export type ReportCategory =
  | 'Infrastruktur'
  | 'Kebersihan'
  | 'Pelayanan Publik'
  | 'Keamanan'
  | 'Lainnya';

export type ReportStatus = 'Diterima' | 'Diproses' | 'Selesai';

export type AspirationType = 'Kritik' | 'Saran';

export type UserRole = 'citizen' | 'humas';

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  password: string;
  role: UserRole;
  createdAt: string;
}

export interface SatisfactionRating {
  stars: number; // 1 - 5
  comment: string;
  ratedAt: string;
}

export interface Report {
  id: string; // e.g., SP-2026-0001
  userId: string;
  reporterName: string;
  category: ReportCategory;
  location: string;
  title: string;
  description: string;
  status: ReportStatus;
  createdAt: string;
  updatedAt: string;
  humasResponse?: string;
  humasRespondedAt?: string;
  humasOfficer?: string;
  rating?: SatisfactionRating;
}

export interface Aspiration {
  id: string; // e.g., ASP-2026-0001
  userId: string;
  senderName: string;
  category: ReportCategory;
  type: AspirationType;
  content: string;
  createdAt: string;
}

export type AppPage =
  | 'auth'
  | 'home'
  | 'complaint'
  | 'complaint-success'
  | 'aspiration'
  | 'aspiration-success'
  | 'status'
  | 'humas';
