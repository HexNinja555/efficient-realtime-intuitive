import React from 'react';
import { Users, MapPin, AlertTriangle, Briefcase, Plus, MessageSquare, ClipboardCheck, Clock, ChevronRight, Play, Coffee } from 'lucide-react';
import { Card, LiveDot, Badge, AvatarStack, Avatar, Button, SectionTitle } from './ui';
import { JOBS, WORKERS, MAP_IMG, PRIORITY_META, STATUS_META, type Job } from './data';
import { useAuth } from '@/contexts/AuthContext';

const Stat: React.FC<{ icon: React.ReactNode; value: string; label: string; tint: string; live?: boolean }> = ({ icon, value, label, tint, live }) => (
  <Card className="p-4 flex-1 min-w-[140px]">
    <div className="flex items-center justify-between">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ backgroundColor: tint + '1a', color: tint }}>{icon}</div>
      {live && <LiveDot />}
    </div>
    <div className="mt-3 text-2xl font-extrabold text-slate-900 tabular-nums">{value}</div>
    <div className="text-xs font-medium text-slate-500">{label}</div>
  </Card>
);

const MiniJob: React.FC<{ job: Job; onOpen: (id: string) => void }> = ({ job, onOpen }) => {
  const p = PRIORITY_META[job.priority];
  const avs = job.workers.map((w) => WORKERS.find((x) => x.id === w)?.avatar || '');
  return (
    <button onClick={() => onOpen(job.id)} className="w-full text-left">
      <Card className="p-4 hover:border-blue-200 transition-colors">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900">{job.title}</p>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500"><MapPin size={12} /> {job.site}</p>
          </div>
          <Badge {...p} />
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="flex items-center gap-1 text-xs font-medium text-slate-500"><Clock size={12} /> {job.start}–{job.end}</span>
          <AvatarStack srcs={avs} />
        </div>
      </Card>
    </button>
  );
};

export const Dashboard: React.FC<{ role: 'supervisor' | 'worker'; onOpenJob: (id: string) => void; onNav: (t: string) => void }> = ({ role, onOpenJob, onNav }) => {
  const { profile } = useAuth();
  const displayName = profile?.full_name ?? 'there';
  const [shift, setShift] = React.useState(false);
  const [onBreak, setBreak] = React.useState(false);
  const [secs, setSecs] = React.useState(0);
  React.useEffect(() => {
    if (!shift || onBreak) return;
    const t = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [shift, onBreak]);
  const fmt = (s: number) => `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const active = JOBS.filter((j) => j.status === 'active');
  const lateW = WORKERS.filter((w) => w.status === 'late');
  const onsite = WORKERS.filter((w) => w.status === 'onsite' || w.status === 'checkedin').length;

  if (role === 'worker') {
    const myJob = JOBS[0];
    return (
      <div className="space-y-5">
        <div>
          <p className="text-sm text-slate-500">Good morning,</p>
          <h1 className="text-2xl font-extrabold text-slate-900">{displayName}</h1>
        </div>
        <Card className="overflow-hidden">
          <div className="relative h-32">
            <img src={MAP_IMG} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
              <div><Badge label="High Priority" color="#fff" bg="#EF4444" /></div>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">0.2 mi away</span>
            </div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"><LiveDot color="#2563EB" /></div>
          </div>
          <div className="p-5">
            <h2 className="text-lg font-extrabold text-slate-900">{myJob.title}</h2>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500"><MapPin size={14} /> {myJob.address}</p>
            <div className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-slate-700"><Clock size={14} /> {myJob.start} – {myJob.end}</div>

            {shift && (
              <div className="mt-4 rounded-2xl bg-slate-900 p-4 text-center">
                <p className="text-xs font-medium text-slate-400">{onBreak ? 'On Break' : 'Shift Running'}</p>
                <p className="mt-1 font-mono text-3xl font-bold text-white tabular-nums">{fmt(secs)}</p>
              </div>
            )}

            <div className="mt-4 flex gap-2">
              {!shift ? (
                <Button variant="success" className="flex-1 py-4 text-base" onClick={() => setShift(true)}>
                  <Play size={18} /> Check In
                </Button>
              ) : (
                <>
                  <Button variant={onBreak ? 'success' : 'ghost'} className="flex-1" onClick={() => setBreak((b) => !b)}>
                    <Coffee size={16} /> {onBreak ? 'Resume' : 'Break'}
                  </Button>
                  <Button variant="danger" className="flex-1" onClick={() => { setShift(false); setSecs(0); setBreak(false); }}>
                    Check Out
                  </Button>
                </>
              )}
            </div>
          </div>
        </Card>

        <SectionTitle title="Supervisor Updates" action={<button onClick={() => onNav('Messages')} className="text-xs font-semibold text-blue-600">Open</button>} />
        <Card className="divide-y divide-slate-100">
          {[{ a: 'Marcus Reid', t: 'Lift starts in 10. Stay clear of Bay 3.', av: WORKERS[0].avatar, time: '06:52' }, { a: 'Dispatch', t: 'Storm warning 3PM — secure loads.', av: WORKERS[4].avatar, time: '08:10' }].map((m, i) => (
            <div key={i} className="flex items-start gap-3 p-4">
              <Avatar src={m.av} size={36} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between"><p className="text-sm font-semibold text-slate-900">{m.a}</p><span className="text-xs text-slate-400">{m.time}</span></div>
                <p className="text-sm text-slate-600">{m.t}</p>
              </div>
            </div>
          ))}
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm text-slate-500"><LiveDot /> Live · Ops Center</p>
          <h1 className="text-2xl font-extrabold text-slate-900">Command Center</h1>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Stat icon={<Users size={18} />} value={`${onsite}`} label="Workers on site" tint="#22C55E" live />
        <Stat icon={<Briefcase size={18} />} value={`${active.length}`} label="Active jobs" tint="#2563EB" />
        <Stat icon={<MapPin size={18} />} value="4" label="Active sites" tint="#8B5CF6" />
        <Stat icon={<AlertTriangle size={18} />} value={`${lateW.length}`} label="Late alerts" tint="#EF4444" />
      </div>

      {lateW.length > 0 && (
        <Card className="border-red-100 bg-red-50/60 p-4">
          <div className="flex items-center gap-2 text-sm font-bold text-red-600"><AlertTriangle size={16} /> {lateW.length} workers running late</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {lateW.map((w) => (
              <div key={w.id} className="flex items-center gap-2 rounded-full bg-white px-2.5 py-1 shadow-sm">
                <Avatar src={w.avatar} size={22} />
                <span className="text-xs font-semibold text-slate-700">{w.name.split(' ')[0]}</span>
                <span className="text-[10px] text-slate-400">{w.site}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Card className="overflow-hidden">
        <div className="relative h-40">
          <img src={MAP_IMG} alt="site map" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-blue-900/10" />
          {active.map((j) => (
            <button key={j.id} onClick={() => onOpenJob(j.id)} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${j.lng}%`, top: `${j.lat}%` }}>
              <span className="flex h-7 w-7 items-center justify-center rounded-full text-white shadow-lg" style={{ backgroundColor: PRIORITY_META[j.priority].color }}>
                <MapPin size={14} />
              </span>
            </button>
          ))}
          <div className="absolute bottom-3 left-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow backdrop-blur">4 sites · 10 workers tracked</div>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-3">
        {[{ i: <Plus size={18} />, l: 'Assign Job', t: 'Jobs' }, { i: <MessageSquare size={18} />, l: 'Message', t: 'Messages' }, { i: <ClipboardCheck size={18} />, l: 'Attendance', t: 'Attendance' }].map((a) => (
          <button key={a.l} onClick={() => onNav(a.t)}>
            <Card className="flex flex-col items-center gap-2 py-4 hover:border-blue-200">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">{a.i}</span>
              <span className="text-xs font-semibold text-slate-700">{a.l}</span>
            </Card>
          </button>
        ))}
      </div>

      <SectionTitle title="Today's Assignments" action={<button onClick={() => onNav('Jobs')} className="flex items-center text-xs font-semibold text-blue-600">All <ChevronRight size={14} /></button>} />
      <div className="space-y-3">
        {active.map((j) => <MiniJob key={j.id} job={j} onOpen={onOpenJob} />)}
      </div>
    </div>
  );
};
