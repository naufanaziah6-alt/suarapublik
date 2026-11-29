import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Megaphone,
  User as UserIcon,
  Mail,
  Lock,
  AtSign,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  MessageSquareHeart,
  SearchCheck,
} from 'lucide-react';
import { FloatingInput } from '../components/FloatingInput';
import { loginAccount, registerCitizen } from '../storage';
import { User } from '../types';

interface AuthPageProps {
  onSuccess: (user: User) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onSuccess }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');

  // Login state
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginErrors, setLoginErrors] = useState<{ identifier?: string; password?: string }>({});

  // Register state
  const [regName, setRegName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regErrors, setRegErrors] = useState<{
    name?: string;
    username?: string;
    email?: string;
    password?: string;
  }>({});

  const [formBannerError, setFormBannerError] = useState('');

  const switchTab = (tab: 'login' | 'register') => {
    setActiveTab(tab);
    setFormBannerError('');
    setLoginErrors({});
    setRegErrors({});
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormBannerError('');
    const errors: { identifier?: string; password?: string } = {};

    if (!loginIdentifier.trim()) {
      errors.identifier = 'Username atau email wajib diisi.';
    }
    if (!loginPassword.trim()) {
      errors.password = 'Kata sandi wajib diisi.';
    }

    if (Object.keys(errors).length > 0) {
      setLoginErrors(errors);
      return;
    }

    setLoginErrors({});
    const res = loginAccount(loginIdentifier, loginPassword);
    if (!res.ok || !res.user) {
      setFormBannerError(res.error || 'Gagal masuk. Periksa kembali data Anda.');
      return;
    }
    onSuccess(res.user);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormBannerError('');
    const errors: {
      name?: string;
      username?: string;
      email?: string;
      password?: string;
    } = {};

    if (!regName.trim()) errors.name = 'Nama lengkap wajib diisi.';
    if (!regUsername.trim()) errors.username = 'Username wajib diisi.';
    else if (regUsername.trim().length < 3) errors.username = 'Username minimal 3 karakter.';

    if (!regEmail.trim()) errors.email = 'Email wajib diisi.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmail.trim())) {
      errors.email = 'Format email tidak valid.';
    }

    if (!regPassword.trim()) errors.password = 'Kata sandi wajib diisi.';
    else if (regPassword.length < 5) errors.password = 'Kata sandi minimal 5 karakter.';

    if (Object.keys(errors).length > 0) {
      setRegErrors(errors);
      return;
    }

    setRegErrors({});
    const res = registerCitizen({
      name: regName,
      username: regUsername,
      email: regEmail,
      password: regPassword,
    });

    if (!res.ok || !res.user) {
      setFormBannerError(res.error || 'Gagal mendaftar.');
      return;
    }
    onSuccess(res.user);
  };

  const fillHumasCredentials = () => {
    setActiveTab('login');
    setFormBannerError('');
    setLoginErrors({});
    setLoginIdentifier('humas');
    setLoginPassword('humas123');
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#EDF2FB] via-[#F4F7FC] to-[#E6EEF9] flex flex-col">
      {/* Subtle decorative radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[#2563EB]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#FF6B6B]/14 blur-3xl"
      />

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-8 sm:px-6 lg:py-12">
        <div className="grid w-full grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Column: Civic Illustration + Slogan "Suaramu Berarti" */}
          <div className="lg:col-span-6 flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#1E2A4A] via-[#233768] to-[#2563EB] p-8 sm:p-10 text-white shadow-2xl shadow-[#1E2A4A]/20 relative overflow-hidden">
            {/* Subtle background pattern */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-72 w-72 translate-x-16 -translate-y-16 rounded-full bg-white/8 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-56 w-56 -translate-x-12 translate-y-12 rounded-full bg-[#FF6B6B]/20 blur-2xl"
            />

            <div className="relative z-10">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 shadow-lg">
                  <Megaphone className="h-6 w-6 text-[#FF8A8A]" />
                </div>
                <div>
                  <span className="text-xl font-bold tracking-tight text-white">SuaraPublik</span>
                  <p className="text-xs text-blue-100/80">Layanan Aspirasi &amp; Pengaduan Instansi</p>
                </div>
              </div>

              {/* Custom Civic Megaphone & Community Illustration */}
              <div className="my-8 flex items-center justify-center">
                <div className="relative flex h-44 w-full max-w-sm items-center justify-center rounded-3xl bg-white/10 border border-white/15 backdrop-blur-sm p-6">
                  <div className="relative flex items-center justify-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#FF6B6B] to-[#F59E0B] shadow-xl shadow-black/25">
                      <Megaphone className="h-12 w-12 text-white -rotate-12" />
                    </div>
                    <div className="absolute -right-14 -top-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10B981] text-white shadow-lg">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div className="absolute -left-14 -bottom-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#1E2A4A] shadow-lg">
                      <MessageSquareHeart className="h-6 w-6 text-[#FF6B6B]" />
                    </div>
                  </div>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-balance">
                Suaramu Berarti
              </h1>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-blue-100/90 max-w-md">
                Sampaikan pengaduan layanan publik dan aspirasi pembangunan secara langsung,
                pantau progres penanganan secara transparan, dan beri penilaian kinerja instansi.
              </p>
            </div>

            <div className="relative z-10 mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/15 pt-6 text-xs text-blue-100">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FF6B6B]/25 text-[#FFB4B4]">
                  <Megaphone className="h-4 w-4" />
                </span>
                <span className="font-medium leading-snug">Lapor Masalah Cepat</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F59E0B]/25 text-[#FDE68A]">
                  <MessageSquareHeart className="h-4 w-4" />
                </span>
                <span className="font-medium leading-snug">Kirim Kritik &amp; Saran</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#10B981]/25 text-[#A7F3D0]">
                  <SearchCheck className="h-4 w-4" />
                </span>
                <span className="font-medium leading-snug">Pantau Progres Real-Time</span>
              </div>
            </div>
          </div>

          {/* Right Column: Glassmorphism Auth Card */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="w-full rounded-3xl border border-white/80 bg-white/75 p-6 sm:p-9 shadow-[0_24px_60px_-15px_rgba(30,42,74,0.14)] backdrop-blur-xl">
              {/* Tab Switcher */}
              <div className="grid grid-cols-2 rounded-2xl bg-slate-100/90 p-1.5">
                <button
                  type="button"
                  onClick={() => switchTab('login')}
                  className={`min-h-[44px] rounded-xl text-sm font-semibold transition-all ${
                    activeTab === 'login'
                      ? 'bg-[#1E2A4A] text-white shadow-md shadow-[#1E2A4A]/20'
                      : 'text-slate-600 hover:text-[#1E2A4A]'
                  }`}
                >
                  Masuk
                </button>
                <button
                  type="button"
                  onClick={() => switchTab('register')}
                  className={`min-h-[44px] rounded-xl text-sm font-semibold transition-all ${
                    activeTab === 'register'
                      ? 'bg-[#1E2A4A] text-white shadow-md shadow-[#1E2A4A]/20'
                      : 'text-slate-600 hover:text-[#1E2A4A]'
                  }`}
                >
                  Daftar
                </button>
              </div>

              <div className="mt-6">
                <h2 className="text-xl sm:text-2xl font-bold text-[#1E2A4A]">
                  {activeTab === 'login' ? 'Selamat Datang Kembali' : 'Buat Akun Masyarakat'}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {activeTab === 'login'
                    ? 'Masuk ke akun Anda untuk melaporkan pengaduan atau memantau status.'
                    : 'Daftarkan diri Anda untuk mulai menyampaikan suara dan aspirasi.'}
                </p>
              </div>

              {formBannerError && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-medium text-red-700"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <span>{formBannerError}</span>
                </div>
              )}

              <AnimatePresence mode="wait">
                {activeTab === 'login' ? (
                  <motion.form
                    key="login-form"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 12 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleLoginSubmit}
                    noValidate
                    className="mt-6 space-y-4"
                  >
                    <FloatingInput
                      id="login-identifier"
                      label="Username atau Email"
                      icon={<UserIcon className="h-4 w-4" />}
                      value={loginIdentifier}
                      onChange={(e) => setLoginIdentifier(e.target.value)}
                      error={loginErrors.identifier}
                      autoComplete="username"
                    />

                    <FloatingInput
                      id="login-password"
                      type="password"
                      label="Kata Sandi"
                      icon={<Lock className="h-4 w-4" />}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      error={loginErrors.password}
                      autoComplete="current-password"
                    />

                    <button
                      type="submit"
                      className="mt-2 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#1E2A4A] to-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/25 transition-all hover:brightness-110 active:scale-[0.98]"
                    >
                      <span>Masuk Sekarang</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    {/* Humas quick access helper */}
                    <div className="mt-5 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                          <div className="text-xs text-slate-600">
                            <p className="font-semibold text-[#1E2A4A]">Akses Petugas Humas</p>
                            <p className="mt-0.5">
                              Username: <span className="font-mono-code font-semibold">humas</span> ·
                              Sandi: <span className="font-mono-code font-semibold">humas123</span>
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={fillHumasCredentials}
                          className="shrink-0 rounded-xl border border-[#2563EB]/30 bg-white px-3 py-2 text-xs font-semibold text-[#2563EB] hover:bg-[#2563EB] hover:text-white transition-colors whitespace-nowrap"
                        >
                          Isi Akun Humas
                        </button>
                      </div>
                    </div>
                  </motion.form>
                ) : (
                  <motion.form
                    key="register-form"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleRegisterSubmit}
                    noValidate
                    className="mt-6 space-y-4"
                  >
                    <FloatingInput
                      id="reg-name"
                      label="Nama Lengkap"
                      icon={<UserIcon className="h-4 w-4" />}
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      error={regErrors.name}
                      autoComplete="name"
                    />

                    <FloatingInput
                      id="reg-username"
                      label="Username"
                      icon={<AtSign className="h-4 w-4" />}
                      value={regUsername}
                      onChange={(e) => setRegUsername(e.target.value)}
                      error={regErrors.username}
                      autoComplete="username"
                    />

                    <FloatingInput
                      id="reg-email"
                      type="email"
                      label="Alamat Email"
                      icon={<Mail className="h-4 w-4" />}
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      error={regErrors.email}
                      autoComplete="email"
                    />

                    <FloatingInput
                      id="reg-password"
                      type="password"
                      label="Kata Sandi"
                      icon={<Lock className="h-4 w-4" />}
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      error={regErrors.password}
                      autoComplete="new-password"
                    />

                    <button
                      type="submit"
                      className="mt-2 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B6B] to-[#F59E0B] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#FF6B6B]/25 transition-all hover:brightness-105 active:scale-[0.98]"
                    >
                      <span>Daftar &amp; Masuk ke Beranda</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>

      <footer className="relative z-10 py-4 text-center text-xs font-medium text-slate-500">
        SuaraPublik - Suaramu Berarti
      </footer>
    </div>
  );
};
