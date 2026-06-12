import React from 'react';

export const cn = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className, children, ...p }) => (
  <div
    className={cn(
      'rounded-3xl bg-white border border-slate-100 shadow-[0_2px_20px_-8px_rgba(15,23,42,0.12)]',
      className
    )}
    {...p}
  >
    {children}
  </div>
);

export const LiveDot: React.FC<{ color?: string }> = ({ color = '#22C55E' }) => (
  <span className="relative flex h-2.5 w-2.5">
    <span
      className="absolute inline-flex h-full w-full rounded-full opacity-60 animate-ping"
      style={{ backgroundColor: color }}
    />
    <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
  </span>
);

export const Badge: React.FC<{ label: string; color: string; bg: string; dot?: boolean }> = ({
  label, color, bg, dot,
}) => (
  <span
    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
    style={{ color, backgroundColor: bg }}
  >
    {dot && <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />}
    {label}
  </span>
);

export const Avatar: React.FC<{ src: string; size?: number; ring?: boolean }> = ({ src, size = 36, ring }) => (
  <img
    src={src}
    alt=""
    className={cn('rounded-full object-cover', ring && 'ring-2 ring-white')}
    style={{ width: size, height: size }}
  />
);

export const AvatarStack: React.FC<{ srcs: string[]; max?: number }> = ({ srcs, max = 4 }) => {
  const shown = srcs.slice(0, max);
  const extra = srcs.length - shown.length;
  return (
    <div className="flex items-center -space-x-2">
      {shown.map((s, i) => (
        <Avatar key={i} src={s} size={28} ring />
      ))}
      {extra > 0 && (
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-500 ring-2 ring-white">
          +{extra}
        </span>
      )}
    </div>
  );
};

export const Button: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' | 'danger' | 'success' }
> = ({ variant = 'primary', className, children, ...p }) => {
  const styles: Record<string, string> = {
    primary: 'bg-[#2563EB] text-white hover:bg-blue-700 active:scale-[0.98] shadow-lg shadow-blue-600/20',
    success: 'bg-[#22C55E] text-white hover:bg-green-600 active:scale-[0.98] shadow-lg shadow-green-500/20',
    danger: 'bg-[#EF4444] text-white hover:bg-red-600 active:scale-[0.98]',
    ghost: 'bg-slate-100 text-slate-700 hover:bg-slate-200 active:scale-[0.98]',
  };
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition-all',
        styles[variant], className
      )}
      {...p}
    >
      {children}
    </button>
  );
};

export const SectionTitle: React.FC<{ title: string; action?: React.ReactNode }> = ({ title, action }) => (
  <div className="flex items-center justify-between px-1">
    <h2 className="text-[15px] font-bold text-slate-900">{title}</h2>
    {action}
  </div>
);
