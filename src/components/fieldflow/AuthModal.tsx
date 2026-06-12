import React from 'react';
import { X, Zap, Mail, Lock, User, HardHat, ShieldCheck, Crown, MapPin, Loader2 } from 'lucide-react';
import { Button } from './ui';
import { useAuth, type Role } from '@/contexts/AuthContext';

const ROLES: { k: Role; label: string; icon: React.ReactNode; desc: string }[] = [
  { k: 'worker', label: 'Worker', icon: <HardHat size={18} />, desc: 'Field crew' },
  { k: 'supervisor', label: 'Supervisor', icon: <ShieldCheck size={18} />, desc: 'Site lead' },
  { k: 'admin', label: 'Admin', icon: <Crown size={18} />, desc: 'Full control' },
];

const Field: React.FC<{ icon: React.ReactNode } & React.InputHTMLAttributes<HTMLInputElement>> = ({ icon, ...p }) => (
  <div className="relative">
    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">{icon}</span>
    <input {...p} className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-400" />
  </div>
);

export const AuthModal: React.FC<{ onClose?: () => void; dismissable?: boolean }> = ({ onClose, dismissable }) => {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = React.useState<'in' | 'up'>('in');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [name, setName] = React.useState('');
  const [site, setSite] = React.useState('Harbor Tower');
  const [role, setRole] = React.useState<Role>('worker');
  const [err, setErr] = React.useState('');
  const [busy, setBusy] = React.useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(''); setBusy(true);
    const res = mode === 'in'
      ? await signIn(email, password)
      : await signUp(email, password, name || email.split('@')[0], role, site);
    setBusy(false);
    if (res.error) setErr(res.error);
    else onClose?.();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm" onClick={() => dismissable && onClose?.()}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white"><Zap size={18} /></span>
            <span className="text-lg font-extrabold text-slate-900">FieldFlow</span>
          </div>
          {dismissable && <button onClick={onClose} className="rounded-full bg-slate-100 p-2"><X size={16} /></button>}
        </div>

        <h2 className="mt-5 text-xl font-extrabold text-slate-900">{mode === 'in' ? 'Welcome back' : 'Create account'}</h2>
        <p className="text-sm text-slate-500">{mode === 'in' ? 'Sign in to your command center' : 'Join your workforce operations'}</p>

        <form onSubmit={submit} className="mt-5 space-y-3">
          {mode === 'up' && <Field icon={<User size={16} />} placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />}
          <Field icon={<Mail size={16} />} type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Field icon={<Lock size={16} />} type="password" required placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

          {mode === 'up' && (
            <>
              <Field icon={<MapPin size={16} />} placeholder="Job site" value={site} onChange={(e) => setSite(e.target.value)} />
              <div className="grid grid-cols-3 gap-2">
                {ROLES.map((r) => (
                  <button type="button" key={r.k} onClick={() => setRole(r.k)} className={`flex flex-col items-center gap-1 rounded-2xl border-2 py-3 transition-all ${role === r.k ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-slate-100 text-slate-400'}`}>
                    {r.icon}
                    <span className="text-[11px] font-bold">{r.label}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {err && <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-600">{err}</p>}

          <Button type="submit" className="w-full py-3.5" disabled={busy}>
            {busy ? <Loader2 size={18} className="animate-spin" /> : mode === 'in' ? 'Sign In' : 'Create Account'}
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-slate-500">
          {mode === 'in' ? "No account? " : 'Already registered? '}
          <button onClick={() => { setMode(mode === 'in' ? 'up' : 'in'); setErr(''); }} className="font-bold text-blue-600">
            {mode === 'in' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
};
