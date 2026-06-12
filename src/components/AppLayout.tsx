import React from 'react';
import { Home, Briefcase, ClipboardCheck, MessageSquare, User, Zap, Wifi, WifiOff, LogIn, Loader2 } from 'lucide-react';
import { Dashboard } from './fieldflow/Dashboard';
import { Jobs } from './fieldflow/Jobs';
import { JobDetail } from './fieldflow/JobDetail';
import { Attendance } from './fieldflow/Attendance';
import { Messages } from './fieldflow/Messages';
import { Profile } from './fieldflow/Profile';
import { AuthModal } from './fieldflow/AuthModal';
import { JOBS } from './fieldflow/data';
import { LiveDot } from './fieldflow/ui';
import { useAuth } from '@/contexts/AuthContext';

type Tab = 'Home' | 'Jobs' | 'Attendance' | 'Messages' | 'Profile';
const TABS: { k: Tab; icon: React.ReactNode }[] = [
  { k: 'Home', icon: <Home size={22} /> },
  { k: 'Jobs', icon: <Briefcase size={22} /> },
  { k: 'Attendance', icon: <ClipboardCheck size={22} /> },
  { k: 'Messages', icon: <MessageSquare size={22} /> },
  { k: 'Profile', icon: <User size={22} /> },
];

const Shell: React.FC<{ children: React.ReactNode; right: React.ReactNode }> = ({ children, right }) => (
  <div className="min-h-screen bg-[#F8FAFC]">
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-[#F8FAFC] shadow-2xl">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white/80 px-5 py-3 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/30"><Zap size={16} /></span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900">FieldFlow</span>
        </div>
        {right}
      </header>
      {children}
    </div>
  </div>
);

const AppLayout: React.FC = () => {
  const { session, profile, loading, signOut } = useAuth();
  const [tab, setTab] = React.useState<Tab>('Home');
  const [openJob, setOpenJob] = React.useState<string | null>(null);
  const [online, setOnline] = React.useState(true);
  const [showAuth, setShowAuth] = React.useState(false);

  const view: 'supervisor' | 'worker' = profile && profile.role === 'worker' ? 'worker' : 'supervisor';
  const goJob = (id: string) => setOpenJob(id);
  const job = JOBS.find((j) => j.id === openJob);

  if (loading) {
    return (
      <Shell right={null}>
        <div className="flex flex-1 flex-col items-center justify-center gap-3 text-slate-400">
          <Loader2 size={28} className="animate-spin text-blue-500" />
          <p className="text-sm">Loading command center…</p>
        </div>
      </Shell>
    );
  }

  // Gate: not signed in
  if (!session || !profile) {
    return (
      <>
        <Shell right={<button onClick={() => setShowAuth(true)} className="flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1.5 text-xs font-bold text-white"><LogIn size={13} /> Sign In</button>}>
          <main className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-xl shadow-blue-600/30"><Zap size={30} /></span>
            <h1 className="mt-5 text-2xl font-extrabold text-slate-900">Workforce Command</h1>
            <p className="mt-2 text-sm text-slate-500">Real-time operations for field teams. Sign in to access your dashboard.</p>
            <button onClick={() => setShowAuth(true)} className="mt-6 w-full rounded-2xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 active:scale-[0.98]">Get Started</button>
          </main>
        </Shell>
        {showAuth && <AuthModal dismissable onClose={() => setShowAuth(false)} />}
      </>
    );
  }

  const render = () => {
    if (openJob && job) return <JobDetail job={job} role={view} onBack={() => setOpenJob(null)} />;
    switch (tab) {
      case 'Home': return <Dashboard role={view} onOpenJob={goJob} onNav={(t) => setTab(t as Tab)} />;
      case 'Jobs': return <Jobs role={view} onOpenJob={goJob} />;
      case 'Attendance': return <Attendance role={view} />;
      case 'Messages': return <Messages />;
      case 'Profile': return <Profile view={view} />;
    }
  };

  return (
    <Shell right={
      <button onClick={() => setOnline((o) => !o)} className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${online ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>
        {online ? <Wifi size={13} /> : <WifiOff size={13} />}
        {online ? 'Live' : 'Offline'}
        {online && <LiveDot />}
      </button>
    }>
      <main className="flex-1 overflow-y-auto px-5 py-5 pb-28">{render()}</main>
      <nav className="fixed bottom-0 left-1/2 z-30 w-full max-w-md -translate-x-1/2 border-t border-slate-100 bg-white/90 px-2 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur-xl">
        <div className="flex items-center justify-around">
          {TABS.map((t) => {
            const active = tab === t.k && !openJob;
            return (
              <button key={t.k} onClick={() => { setTab(t.k); setOpenJob(null); }} className="flex flex-1 flex-col items-center gap-1 py-1.5">
                <span className={`transition-colors ${active ? 'text-blue-600' : 'text-slate-400'}`}>{t.icon}</span>
                <span className={`text-[10px] font-semibold transition-colors ${active ? 'text-blue-600' : 'text-slate-400'}`}>{t.k}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </Shell>
  );
};

export default AppLayout;
