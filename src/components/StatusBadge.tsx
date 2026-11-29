import React from 'react';
import { CheckCircle2, Clock, Inbox } from 'lucide-react';
import { ReportStatus } from '../types';

interface StatusBadgeProps {
  status: ReportStatus;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const config: Record<
    ReportStatus,
    { bg: string; text: string; border: string; icon: React.ReactNode }
  > = {
    Diterima: {
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      border: 'border-blue-200',
      icon: <Inbox className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />,
    },
    Diproses: {
      bg: 'bg-amber-50',
      text: 'text-amber-700',
      border: 'border-amber-200',
      icon: <Clock className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />,
    },
    Selesai: {
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
      border: 'border-emerald-200',
      icon: <CheckCircle2 className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />,
    },
  };

  const style = config[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border font-semibold whitespace-nowrap shrink-0 ${
        style.bg
      } ${style.text} ${style.border} ${
        size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs sm:text-sm'
      }`}
    >
      {style.icon}
      <span>{status}</span>
    </span>
  );
};
