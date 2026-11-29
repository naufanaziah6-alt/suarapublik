import React, { useState } from 'react';
import {
  ArrowLeft,
  User as UserIcon,
  FolderKanban,
  MapPin,
  FileText,
  AlignLeft,
  Send,
  AlertCircle,
  MessageSquareWarning,
} from 'lucide-react';
import { FloatingInput, FloatingSelect, FloatingTextarea } from '../components/FloatingInput';
import { Report, ReportCategory, User } from '../types';
import { createReport } from '../storage';

const CATEGORIES: ReportCategory[] = [
  'Infrastruktur',
  'Kebersihan',
  'Pelayanan Publik',
  'Keamanan',
  'Lainnya',
];

interface ComplaintFormPageProps {
  user: User;
  onBackHome: () => void;
  onSubmitted: (report: Report) => void;
}

export const ComplaintFormPage: React.FC<ComplaintFormPageProps> = ({
  user,
  onBackHome,
  onSubmitted,
}) => {
  const [name, setName] = useState(user.name);
  const [category, setCategory] = useState<string>('');
  const [location, setLocation] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const [errors, setErrors] = useState<{
    name?: string;
    category?: string;
    location?: string;
    title?: string;
    description?: string;
  }>({});
  const [hasSummaryError, setHasSummaryError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};

    if (!name.trim()) nextErrors.name = 'Nama pelapor wajib diisi.';
    if (!category) nextErrors.category = 'Pilih kategori masalah terlebih dahulu.';
    if (!location.trim()) nextErrors.location = 'Lokasi kejadian wajib diisi.';
    if (!title.trim()) nextErrors.title = 'Judul pengaduan wajib diisi.';
    if (!description.trim()) nextErrors.description = 'Deskripsi lengkap masalah wajib diisi.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setHasSummaryError(true);
      return;
    }

    setErrors({});
    setHasSummaryError(false);

    const created = createReport({
      userId: user.id,
      reporterName: name.trim(),
      category: category as ReportCategory,
      location: location.trim(),
      title: title.trim(),
      description: description.trim(),
    });

    onSubmitted(created);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#1E2A4A] shadow-sm transition-all hover:bg-slate-50 active:scale-[0.97] min-h-[44px]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </button>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-[#1E2A4A]/5">
        {/* Card Header Banner */}
        <div className="bg-gradient-to-r from-[#FF6B6B] to-[#F43F5E] px-6 py-6 sm:px-8 text-white">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
              <MessageSquareWarning className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Formulir Pengaduan</h1>
              <p className="mt-0.5 text-xs sm:text-sm text-rose-50">
                Lengkapi seluruh data pengaduan Anda agar petugas dapat segera menindaklanjuti.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-5">
          {hasSummaryError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-medium text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              <span>
                Data belum lengkap! Mohon periksa dan isi semua kolom yang ditandai merah di bawah
                ini.
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FloatingInput
              id="complaint-name"
              label="Nama Pelapor"
              icon={<UserIcon className="h-4 w-4" />}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
              }}
              error={errors.name}
            />

            <FloatingSelect
              id="complaint-category"
              label="Kategori Masalah"
              icon={<FolderKanban className="h-4 w-4" />}
              value={category}
              options={CATEGORIES}
              onChange={(e) => {
                setCategory(e.target.value);
                if (errors.category) setErrors((p) => ({ ...p, category: undefined }));
              }}
              error={errors.category}
            />
          </div>

          <FloatingInput
            id="complaint-location"
            label="Lokasi Kejadian"
            icon={<MapPin className="h-4 w-4" />}
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              if (errors.location) setErrors((p) => ({ ...p, location: undefined }));
            }}
            error={errors.location}
          />

          <FloatingInput
            id="complaint-title"
            label="Judul Pengaduan"
            icon={<FileText className="h-4 w-4" />}
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors((p) => ({ ...p, title: undefined }));
            }}
            error={errors.title}
          />

          <FloatingTextarea
            id="complaint-description"
            label="Deskripsi Lengkap Masalah"
            icon={<AlignLeft className="h-4 w-4" />}
            value={description}
            rows={5}
            onChange={(e) => {
              setDescription(e.target.value);
              if (errors.description) setErrors((p) => ({ ...p, description: undefined }));
            }}
            error={errors.description}
          />

          <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="min-h-[48px] rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition-all hover:bg-slate-50 active:scale-[0.98]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B6B] to-[#F43F5E] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#FF6B6B]/25 transition-all hover:brightness-105 active:scale-[0.98]"
            >
              <Send className="h-4 w-4" />
              <span>Kirim Pengaduan</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
