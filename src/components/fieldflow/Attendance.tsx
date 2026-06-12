import React from 'react';
import { MapPin, Play, Coffee, Clock, CheckCircle2, Calendar } from 'lucide-react';
import { Card, Badge, Avatar, Button, LiveDot, SectionTitle } from './ui';
import { WORKERS, STATUS_META, type WorkerStatus } from './data';

const FILTERS: { k: WorkerStatus | 'all'; l: string }[] = [
  { k: 'all', l: 'All' }, { k: 'onsite', l: 'On Site' }, { k: 'checkedin', l: 'Checked In' }, { k: 'late', l: 'Late' }, { k: 'notstarted', l: 'Not Started' },
];

const SupervisorAttendance: React.FC = () => {
  const [filter, setFilter] = React.useState<WorkerStatus | 'all'>('all');
  const list = WORKERS.filter((w) => filter === 'all' || w.status === filter);
  const counts = (s: WorkerStatus) => WORKERS.filter((w) => w.status === s).length;
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-slate-900">Attendance</h1>
        <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500"><LiveDot /> Live</p>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {(['onsite', 'checkedin', 'late', 'notstarted'] as WorkerStatus[]).map((s) => (
          <Card key={s} className="p-3 text-center">
            <div className="text-xl font-extrabold tabular-nums" style={{ color: STATUS_META[s].color }}>{counts(s)}</div>
            <div className="mt-0.5 text-[10px] font-medium text-slate-500">{STATUS_META[s].label}</div>
          </Card>
        ))}
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <button key={f.k} onClick={() => setFilter(f.k)} className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold ${filter === f.k ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'}`}>{f.l}</button>
        ))}
      </div>
      <Card className="divide-y divide-slate-100">
        {list.map((w) => {
          const m = STATUS_META[w.status];
          return (
            <div key={w.id} className="flex items-center gap-3 p-3.5">
              <div className="relative">
                <Avatar src={w.avatar} size={42} />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full ring-2 ring-white" style={{ backgroundColor: m.color }} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-900">{w.name}</p>
                <p className="flex items-center gap-1 text-xs text-slate-500"><MapPin size={11} /> {w.site} · {w.distance}</p>
              </div>
              <div className="text-right">
                <Badge label={m.label} color={m.color} bg={m.bg} />
                {w.checkIn && <p className="mt-1 text-[10px] text-slate-400">in {w.checkIn}</p>}
              </div>
            </div>
          );
        })}
      </Card>
    </div>
  );
};

const WorkerAttendance: React.FC = () => {
  const [shift, setShift] = React.useState(false);
  const [onBreak, setBreak] = React.useState(false);
  const [secs, setSecs] = React.useState(0);
  React.useEffect(() => {
    if (!shift || onBreak) return;
    const t = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [shift, onBreak]);
  const fmt = (s: number) => `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const week = [['Mon', 8.5], ['Tue', 9], ['Wed', 7.5], ['Thu', 8], ['Fri', shift ? +(secs / 3600).toFixed(1) : 0]] as [string, number][];
  const total = week.reduce((a, [, h]) => a + h, 0);

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-extrabold text-slate-900">My Attendance</h1>
      <Card className="bg-slate-900 p-6 text-center">
        <p className="text-xs font-medium text-slate-400">{shift ? (onBreak ? 'On Break' : 'Current Shift') : 'Not Checked In'}</p>
        <p className="mt-2 font-mono text-4xl font-bold text-white tabular-nums">{fmt(secs)}</p>
        <p className="mt-1 text-xs text-slate-500">Harbor Tower · GPS verified</p>
        <div className="mt-5 flex gap-2">
          {!shift ? (
            <Button variant="success" className="flex-1 py-4 text-base" onClick={() => setShift(true)}><Play size={18} /> Check In</Button>
          ) : (
            <>
              <Button variant={onBreak ? 'success' : 'ghost'} className="flex-1" onClick={() => setBreak((b) => !b)}><Coffee size={16} /> {onBreak ? 'Resume' : 'Break'}</Button>
              <Button variant="danger" className="flex-1" onClick={() => { setShift(false); setSecs(0); setBreak(false); }}>Check Out</Button>
            </>
          )}
        </div>
      </Card>

      <SectionTitle title="This Week" action={<span className="text-xs font-bold text-blue-600">{total.toFixed(1)}h</span>} />
      <Card className="p-5">
        <div className="flex items-end justify-between gap-2" style={{ height: 120 }}>
          {week.map(([d, h]) => (
            <div key={d} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex w-full flex-1 items-end">
                <div className="w-full rounded-t-lg bg-gradient-to-t from-blue-600 to-blue-400 transition-all" style={{ height: `${(h / 10) * 100}%`, minHeight: 4 }} />
              </div>
              <span className="text-[10px] font-medium text-slate-500">{d}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
          <span className="flex items-center gap-1.5 text-slate-500"><Clock size={14} /> Overtime</span>
          <span className="font-bold text-amber-500">{Math.max(0, total - 40).toFixed(1)}h</span>
        </div>
      </Card>

      <SectionTitle title="Recent" />
      <Card className="divide-y divide-slate-100">
        {[['Thu, Jun 11', '07:02 – 16:00', '8.5h'], ['Wed, Jun 10', '06:58 – 15:30', '7.5h'], ['Tue, Jun 9', '07:00 – 16:30', '9.0h']].map(([d, t, h]) => (
          <div key={d} className="flex items-center gap-3 p-3.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-50 text-green-600"><CheckCircle2 size={18} /></span>
            <div className="flex-1"><p className="text-sm font-semibold text-slate-900">{d}</p><p className="text-xs text-slate-500">{t}</p></div>
            <span className="text-sm font-bold text-slate-700">{h}</span>
          </div>
        ))}
      </Card>
    </div>
  );
};

export const Attendance: React.FC<{ role: 'supervisor' | 'worker' }> = ({ role }) =>
  role === 'supervisor' ? <SupervisorAttendance /> : <WorkerAttendance />;
