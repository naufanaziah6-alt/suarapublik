import { Aspiration, Report, ReportStatus, SatisfactionRating, User } from './types';

const KEYS = {
  USERS: 'suarapublik_users',
  CURRENT_USER: 'suarapublik_current_user',
  REPORTS: 'suarapublik_reports',
  ASPIRATIONS: 'suarapublik_aspirations',
  SEEDED: 'suarapublik_seeded_v1',
};

const SEED_REPORTS: Report[] = [
  {
    id: 'SP-2026-0001',
    userId: 'seed-user-1',
    reporterName: 'Rina Kusuma',
    category: 'Infrastruktur',
    location: 'Jl. Merdeka Selatan No. 14, Kec. Gambir',
    title: 'Lampu Penerangan Jalan Padam di Simpang Tiga',
    description:
      'Sudah tiga malam berturut-turut lampu penerangan jalan di tikungan simpang tiga padam total sehingga rawan kecelakaan bagi pengendara dan pejalan kaki.',
    status: 'Selesai',
    createdAt: '2026-11-20T09:15:00.000Z',
    updatedAt: '2026-11-24T14:30:00.000Z',
    humasResponse:
      'Terima kasih atas laporan Anda. Tim teknisi Dinas Perhubungan telah melakukan penggantian panel lampu LED baru pada 24 November 2026 pukul 13.45 WIB. Penerangan jalan kini sudah menyala normal.',
    humasRespondedAt: '2026-11-24T14:30:00.000Z',
    humasOfficer: 'Tim Humas Instansi',
    rating: {
      stars: 5,
      comment: 'Penanganan sangat cepat dan lampu jalan sekarang terang kembali. Terima kasih!',
      ratedAt: '2026-11-24T16:10:00.000Z',
    },
  },
  {
    id: 'SP-2026-0002',
    userId: 'seed-user-2',
    reporterName: 'Budi Santoso',
    category: 'Kebersihan',
    location: 'Pasar Baru Blok C & Saluran Drainase Utara',
    title: 'Penumpukan Sampah dan Saluran Air Tersumbat',
    description:
      'Bak penampungan sampah di sisi timur pasar sudah penuh sejak kemarin dan sebagian sampah terbawa masuk ke selokan saat hujan.',
    status: 'Diproses',
    createdAt: '2026-11-26T08:40:00.000Z',
    updatedAt: '2026-11-27T11:20:00.000Z',
    humasResponse:
      'Laporan telah diteruskan ke Unit Kebersihan Wilayah. Armada pengangkut dan tim pembersihan drainase dijadwalkan bekerja di lokasi hari ini.',
    humasRespondedAt: '2026-11-27T11:20:00.000Z',
    humasOfficer: 'Tim Humas Instansi',
  },
  {
    id: 'SP-2026-0003',
    userId: 'seed-user-3',
    reporterName: 'Siti Aminah',
    category: 'Pelayanan Publik',
    location: 'Loket Layanan Terpadu Lantai 1',
    title: 'Antrean Pengambilan Berkas Administrasi Terlalu Lama',
    description:
      'Pada jam sibuk pagi hari hanya tersedia satu loket aktif untuk pengambilan berkas sehingga antrean mengular hingga ke ruang tunggu luar.',
    status: 'Diterima',
    createdAt: '2026-11-28T10:05:00.000Z',
    updatedAt: '2026-11-28T10:05:00.000Z',
  },
];

const SEED_ASPIRATIONS: Aspiration[] = [
  {
    id: 'ASP-2026-0001',
    userId: 'seed-user-1',
    senderName: 'Dewi Lestari',
    category: 'Pelayanan Publik',
    type: 'Saran',
    content:
      'Sebaiknya disediakan jalur antrean prioritas khusus lansia, ibu hamil, dan penyandang disabilitas dengan penanda yang lebih jelas di pintu masuk.',
    createdAt: '2026-11-25T13:20:00.000Z',
  },
  {
    id: 'ASP-2026-0002',
    userId: 'seed-user-2',
    senderName: 'Ahmad Fauzi',
    category: 'Keamanan',
    type: 'Kritik',
    content:
      'Pos jaga di area parkir barat sering kosong pada sore hari menjelang magrib. Mohon penjadwalan ulang shift petugas agar keamanan tetap terjaga.',
    createdAt: '2026-11-27T15:50:00.000Z',
  },
];

export function initializeStorage(): void {
  if (typeof window === 'undefined') return;
  if (!localStorage.getItem(KEYS.SEEDED)) {
    if (!localStorage.getItem(KEYS.REPORTS)) {
      localStorage.setItem(KEYS.REPORTS, JSON.stringify(SEED_REPORTS));
    }
    if (!localStorage.getItem(KEYS.ASPIRATIONS)) {
      localStorage.setItem(KEYS.ASPIRATIONS, JSON.stringify(SEED_ASPIRATIONS));
    }
    if (!localStorage.getItem(KEYS.USERS)) {
      localStorage.setItem(KEYS.USERS, JSON.stringify([]));
    }
    localStorage.setItem(KEYS.SEEDED, 'true');
  }
}

export function getUsers(): User[] {
  initializeStorage();
  try {
    return JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
  } catch {
    return [];
  }
}

export function getCurrentUser(): User | null {
  try {
    const raw = localStorage.getItem(KEYS.CURRENT_USER);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function setCurrentUser(user: User | null): void {
  if (user) {
    localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(KEYS.CURRENT_USER);
  }
}

export function registerCitizen(params: {
  name: string;
  username: string;
  email: string;
  password: string;
}): { ok: boolean; error?: string; user?: User } {
  const users = getUsers();
  const cleanUsername = params.username.trim().toLowerCase();
  const cleanEmail = params.email.trim().toLowerCase();

  if (cleanUsername === 'humas') {
    return { ok: false, error: 'Username "humas" dicadangkan untuk akun petugas resmi.' };
  }

  const duplicate = users.find(
    (u) => u.username.toLowerCase() === cleanUsername || u.email.toLowerCase() === cleanEmail
  );
  if (duplicate) {
    return {
      ok: false,
      error: 'Username atau email sudah terdaftar. Silakan masuk dengan akun Anda.',
    };
  }

  const newUser: User = {
    id: `usr-${Date.now()}`,
    name: params.name.trim(),
    username: params.username.trim(),
    email: params.email.trim(),
    password: params.password,
    role: 'citizen',
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));
  setCurrentUser(newUser);
  return { ok: true, user: newUser };
}

export function loginAccount(identifier: string, password: string): {
  ok: boolean;
  error?: string;
  user?: User;
} {
  const cleanId = identifier.trim().toLowerCase();

  // Official Humas Account
  if (cleanId === 'humas') {
    if (password === 'humas123') {
      const humasUser: User = {
        id: 'humas-admin',
        name: 'Petugas Humas',
        username: 'humas',
        email: 'humas@suarapublik.go.id',
        password: '',
        role: 'humas',
        createdAt: '2026-01-01T00:00:00.000Z',
      };
      setCurrentUser(humasUser);
      return { ok: true, user: humasUser };
    }
    return { ok: false, error: 'Kata sandi akun Humas tidak sesuai.' };
  }

  const users = getUsers();
  const found = users.find(
    (u) => u.username.toLowerCase() === cleanId || u.email.toLowerCase() === cleanId
  );

  if (!found) {
    return {
      ok: false,
      error: 'Akun tidak ditemukan. Silakan periksa kembali atau daftar akun baru.',
    };
  }

  if (found.password !== password) {
    return { ok: false, error: 'Kata sandi salah. Silakan coba lagi.' };
  }

  setCurrentUser(found);
  return { ok: true, user: found };
}

export function logoutAccount(): void {
  setCurrentUser(null);
}

export function getReports(): Report[] {
  initializeStorage();
  try {
    const raw = localStorage.getItem(KEYS.REPORTS);
    const list: Report[] = raw ? JSON.parse(raw) : [];
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch {
    return [];
  }
}

export function generateNextReportNumber(existingReports: Report[]): string {
  let maxNum = 0;
  for (const r of existingReports) {
    const match = r.id.match(/^SP-2026-(\d+)$/i);
    if (match) {
      const n = parseInt(match[1], 10);
      if (n > maxNum) maxNum = n;
    }
  }
  const next = maxNum + 1;
  return `SP-2026-${String(next).padStart(4, '0')}`;
}

export function createReport(
  payload: Omit<Report, 'id' | 'status' | 'createdAt' | 'updatedAt'>
): Report {
  const reports = getReports();
  const now = new Date().toISOString();
  const newReport: Report = {
    ...payload,
    id: generateNextReportNumber(reports),
    status: 'Diterima',
    createdAt: now,
    updatedAt: now,
  };
  const updated = [newReport, ...reports];
  localStorage.setItem(KEYS.REPORTS, JSON.stringify(updated));
  return newReport;
}

export function findReportByNumber(reportNumber: string): Report | null {
  const normalized = reportNumber.trim().toUpperCase();
  if (!normalized) return null;
  const reports = getReports();
  return reports.find((r) => r.id.toUpperCase() === normalized) || null;
}

export function updateReportByHumas(
  reportId: string,
  updates: { status: ReportStatus; humasResponse: string }
): Report | null {
  const reports = getReports();
  const index = reports.findIndex((r) => r.id === reportId);
  if (index === -1) return null;

  const now = new Date().toISOString();
  const trimmedResponse = updates.humasResponse.trim();

  const updatedReport: Report = {
    ...reports[index],
    status: updates.status,
    updatedAt: now,
    ...(trimmedResponse
      ? {
          humasResponse: trimmedResponse,
          humasRespondedAt: now,
          humasOfficer: 'Tim Humas Instansi',
        }
      : {}),
  };

  reports[index] = updatedReport;
  localStorage.setItem(KEYS.REPORTS, JSON.stringify(reports));
  return updatedReport;
}

export function submitReportSatisfaction(
  reportId: string,
  stars: number,
  comment: string
): Report | null {
  const reports = getReports();
  const index = reports.findIndex((r) => r.id === reportId);
  if (index === -1) return null;

  const rating: SatisfactionRating = {
    stars,
    comment: comment.trim(),
    ratedAt: new Date().toISOString(),
  };

  reports[index] = {
    ...reports[index],
    rating,
  };
  localStorage.setItem(KEYS.REPORTS, JSON.stringify(reports));
  return reports[index];
}

export function getAspirations(): Aspiration[] {
  initializeStorage();
  try {
    const raw = localStorage.getItem(KEYS.ASPIRATIONS);
    const list: Aspiration[] = raw ? JSON.parse(raw) : [];
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch {
    return [];
  }
}

export function createAspiration(
  payload: Omit<Aspiration, 'id' | 'createdAt'>
): Aspiration {
  const aspirations = getAspirations();
  const now = new Date().toISOString();
  let maxNum = 0;
  for (const a of aspirations) {
    const match = a.id.match(/^ASP-2026-(\d+)$/i);
    if (match) {
      const n = parseInt(match[1], 10);
      if (n > maxNum) maxNum = n;
    }
  }
  const nextId = `ASP-2026-${String(maxNum + 1).padStart(4, '0')}`;
  const newAspiration: Aspiration = {
    ...payload,
    id: nextId,
    createdAt: now,
  };
  const updated = [newAspiration, ...aspirations];
  localStorage.setItem(KEYS.ASPIRATIONS, JSON.stringify(updated));
  return newAspiration;
}

export function getAppStatistics() {
  const reports = getReports();
  const aspirations = getAspirations();
  const completedReports = reports.filter((r) => r.status === 'Selesai');
  const ratedReports = reports.filter((r) => r.rating && r.rating.stars >= 1);
  const avgSatisfaction =
    ratedReports.length > 0
      ? ratedReports.reduce((sum, r) => sum + (r.rating?.stars || 0), 0) / ratedReports.length
      : 0;

  return {
    totalReports: reports.length,
    completedReports: completedReports.length,
    inProgressReports: reports.filter((r) => r.status === 'Diproses').length,
    receivedReports: reports.filter((r) => r.status === 'Diterima').length,
    totalAspirations: aspirations.length,
    ratedCount: ratedReports.length,
    avgSatisfaction: Number(avgSatisfaction.toFixed(1)),
  };
}

export function formatIndonesianDate(isoString: string): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}
