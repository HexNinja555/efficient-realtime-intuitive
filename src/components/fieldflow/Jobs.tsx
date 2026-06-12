import React from 'react';
import { Plus, MapPin, Clock, Search, X, Check, Copy, Zap } from 'lucide-react';
import { Card, Badge, AvatarStack, Avatar, Button, SectionTitle } from './ui';
import { JOBS, WORKERS, PRIORITY_META, type Job, type JobStatus, type Priority } from './data';

const FILTERS: { k: JobStatus | 'all'; l: string }[] = [
  { k: 'all', l: 'All' }, { k: 'active', l: 'Active' }, { k: 'scheduled', l: 'Scheduled' }, { k: 'completed', l: 'Done' },
];

const JobRow: React.FC<{ job: Job; onOpen: (id: string) => void }> = ({ job, onOpen }) => {
  const avs = job.workers.map((w) => WORKERS.find((x) => x.id === w)?.avatar || '');
  return (
    <button onClick={() => onOpen(job.id)} className="w-full text-left">
      <Card className="p-4 hover:border-blue-200 transition-colors">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900">{job.title}</p>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500"><MapPin size={12} /> {job.site}</p>
          </div>
          <Badge {...PRIORITY_META[job.priority]} />
        </div>
        <p className="mt-2 line-clamp-1 text-xs text-slate-400">{job.instructions}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="flex items-center gap-1 text-xs font-medium text-slate-500"><Clock size={12} /> {job.start}–{job.end}</span>
          <AvatarStack srcs={avs} />
        </div>
      </Card>
    </button>
  );
};

const AssignSheet: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [sel, setSel] = React.useState<string[]>([]);
  const [title, setTitle] = React.useState('');
  const [priority, setPriority] = React.useState<Priority>('medium');
  const sorted = [...WORKERS].sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md max-h-[88vh] overflow-y-auto rounded-t-3xl bg-white p-5 sm:rounded-3xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900">New Assignment</h2>
          <button onClick={onClose} className="rounded-full bg-slate-100 p-2"><X size={16} /></button>
        </div>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Job title" className="mt-4 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400" />
        <div className="mt-3 flex gap-2">
          {(['high', 'medium', 'low'] as Priority[]).map((p) => (
            <button key={p} onClick={() => setPriority(p)} className="flex-1 rounded-2xl border-2 py-2 text-xs font-semibold capitalize transition-all" style={priority === p ? { borderColor: PRIORITY_META[p].color, backgroundColor: PRIORITY_META[p].bg, color: PRIORITY_META[p].color } : { borderColor: '#e2e8f0', color: '#64748b' }}>{p}</button>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2 text-sm font-bold text-slate-900"><Zap size={15} className="text-amber-500" /> Closest available</div>
        <div className="mt-2 space-y-1.5">
          {sorted.map((w) => {
            const on = sel.includes(w.id);
            return (
              <button key={w.id} onClick={() => setSel((s) => on ? s.filter((x) => x !== w.id) : [...s, w.id])} className={`flex w-full items-center gap-3 rounded-2xl border-2 p-2.5 text-left transition-all ${on ? 'border-blue-500 bg-blue-50' : 'border-slate-100'}`}>
                <Avatar src={w.avatar} size={36} />
                <div className="flex-1"><p className="text-sm font-semibold text-slate-900">{w.name}</p><p className="text-xs text-slate-500">{w.role} · {w.distance}</p></div>
                <span className={`flex h-6 w-6 items-center justify-center rounded-full ${on ? 'bg-blue-600 text-white' : 'bg-slate-100'}`}>{on && <Check size={14} />}</span>
              </button>
            );
          })}
        </div>
        <Button className="mt-4 w-full py-4" onClick={onClose}>Assign {sel.length > 0 ? `${sel.length} worker${sel.length > 1 ? 's' : ''}` : 'Job'}</Button>
      </div>
    </div>
  );
};

export const Jobs: React.FC<{ onOpenJob: (id: string) => void; role: 'supervisor' | 'worker' }> = ({ onOpenJob, role }) => {
  const [filter, setFilter] = React.useState<JobStatus | 'all'>('all');
  const [q, setQ] = React.useState('');
  const [sheet, setSheet] = React.useState(false);
  const list = JOBS.filter((j) => (filter === 'all' || j.status === filter) && (j.title.toLowerCase().includes(q.toLowerCase()) || j.site.toLowerCase().includes(q.toLowerCase())));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-slate-900">Jobs</h1>
        {role === 'supervisor' && <Button className="px-4 py-2.5 text-sm" onClick={() => setSheet(true)}><Plus size={16} /> Assign</Button>}
      </div>

      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search jobs or sites…" className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-400" />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <button key={f.k} onClick={() => setFilter(f.k)} className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all ${filter === f.k ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'}`}>{f.l}</button>
        ))}
      </div>

      <div className="space-y-3">
        {list.length === 0 && <p className="py-10 text-center text-sm text-slate-400">No jobs match your filters.</p>}
        {list.map((j) => <JobRow key={j.id} job={j} onOpen={onOpenJob} />)}
      </div>

      {sheet && <AssignSheet onClose={() => setSheet(false)} />}
    </div>
  );
};
