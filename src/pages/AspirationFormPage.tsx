import React, { useState } from 'react';
import {
  ArrowLeft,
  User as UserIcon,
  FolderKanban,
  MessageSquareText,
  Lightbulb,
  MessageCircleWarning,
  Sparkles,
  Send,
  AlertCircle,
} from 'lucide-react';
import { FloatingInput, FloatingSelect, FloatingTextarea } from '../components/FloatingInput';
import { Aspiration, AspirationType, ReportCategory, User } from '../types';
import { createAspiration } from '../storage';

const CATEGORIES: ReportCategory[] = [
  'Infrastruktur',
  'Kebersihan',
  'Pelayanan Publik',
  'Keamanan',
  'Lainnya',
];

interface AspirationFormPageProps {
  user: User;
  onBackHome: () => void;
  onSubmitted: (aspiration: Aspiration) => void;
}

export const AspirationFormPage: React.FC<AspirationFormPageProps> = ({
  user,
  onBackHome,
  onSubmitted,
}) => {
  const [name, setName] = useState(user.name);
  const [category, setCategory] = useState<string>('');
  const [type, setType] = useState<AspirationType | ''>('');
  const [content, setContent] = useState('');

  const [errors, setErrors] = useState<{
    name?: string;
    category?: string;
    type?: string;
    content?: string;
  }>({});
  const [hasSummaryError, setHasSummaryError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};

    if (!name.trim()) nextErrors.name = 'Nama pengirim wajib diisi.';
    if (!category) nextErrors.category = 'Pilih kategori aspirasi terlebih dahulu.';
    if (!type) nextErrors.type = 'Pilih jenis aspirasi (Kritik atau Saran).';
    if (!content.trim()) nextErrors.content = 'Isi aspirasi wajib diisi.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setHasSummaryError(true);
      return;
    }

    setErrors({});
    setHasSummaryError(false);

    const created = createAspiration({
      userId: user.id,
      senderName: name.trim(),
      category: category as ReportCategory,
      type: type as AspirationType,
      content: content.trim(),
    });

    onSubmitted(created);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6">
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
        <div className="bg-gradient-to-r from-[#F59E0B] to-[#EA580C] px-6 py-6 sm:px-8 text-white">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
              <Lightbulb className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Formulir Aspirasi</h1>
              <p className="mt-0.5 text-xs sm:text-sm text-amber-50">
                Bagikan kritik konstruktif atau saran perbaikan untuk kemajuan layanan instansi.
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
              <span>Mohon lengkapi seluruh kolom aspirasi sebelum mengirim.</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FloatingInput
              id="asp-name"
              label="Nama Pengirim"
              icon={<UserIcon className="h-4 w-4" />}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
              }}
              error={errors.name}
            />

            <FloatingSelect
              id="asp-category"
              label="Kategori"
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

          {/* Jenis Aspirasi (Kritik / Saran) */}
          <div>
            <p className="mb-2 text-xs font-semibold text-slate-600">Jenis Aspirasi</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setType('Kritik');
                  if (errors.type) setErrors((p) => ({ ...p, type: undefined }));
                }}
                className={`flex min-h-[56px] items-center justify-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-semibold transition-all active:scale-[0.98] ${
                  type === 'Kritik'
                    ? 'border-[#FF6B6B] bg-rose-50 text-[#E11D48] ring-4 ring-[#FF6B6B]/15'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                <MessageCircleWarning className="h-4 w-4" />
                <span>Kritik</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setType('Saran');
                  if (errors.type) setErrors((p) => ({ ...p, type: undefined }));
                }}
                className={`flex min-h-[56px] items-center justify-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-semibold transition-all active:scale-[0.98] ${
                  type === 'Saran'
                    ? 'border-[#F59E0B] bg-amber-50 text-amber-800 ring-4 ring-amber-500/15'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                <Sparkles className="h-4 w-4" />
                <span>Saran</span>
              </button>
            </div>
            {errors.type && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.type}</span>
              </p>
            )}
          </div>

          <FloatingTextarea
            id="asp-content"
            label="Isi Kritik atau Saran Anda"
            icon={<MessageSquareText className="h-4 w-4" />}
            value={content}
            rows={5}
            onChange={(e) => {
              setContent(e.target.value);
              if (errors.content) setErrors((p) => ({ ...p, content: undefined }));
            }}
            error={errors.content}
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
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#EA580C] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-amber-500/25 transition-all hover:brightness-105 active:scale-[0.98]"
            >
              <Send className="h-4 w-4" />
              <span>Kirim Aspirasi</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
