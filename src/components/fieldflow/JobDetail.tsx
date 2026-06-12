import React from 'react';
import { ArrowLeft, MapPin, Clock, Camera, Send, CheckCircle2, Circle, Navigation } from 'lucide-react';
import { Card, Badge, Avatar, Button } from './ui';
import { WORKERS, MAP_IMG, PRIORITY_META, type Job } from './data';

export const JobDetail: React.FC<{ job: Job; role: 'supervisor' | 'worker'; onBack: () => void }> = ({ job, role, onBack }) => {
  const [tasks, setTasks] = React.useState(job.tasks);
  const [note, setNote] = React.useState('');
  const [notes, setNotes] = React.useState<string[]>([job.instructions]);
  const workers = job.workers.map((w) => WORKERS.find((x) => x.id === w)!).filter(Boolean);
  const done = tasks.filter((t) => t.done).length;
  const pct = Math.round((done / tasks.length) * 100);

  return (
    <div className="space-y-5 pb-4">
      <button onClick={onBack} className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900">
        <ArrowLeft size={18} /> Back
      </button>

      <Card className="overflow-hidden">
        <div className="relative h-44">
          <img src={MAP_IMG} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-lg" style={{ backgroundColor: PRIORITY_META[job.priority].color }}><MapPin size={16} /></span>
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <Badge {...PRIORITY_META[job.priority]} />
            <h1 className="mt-2 text-xl font-extrabold">{job.title}</h1>
            <p className="flex items-center gap-1.5 text-sm text-white/80"><MapPin size={14} /> {job.address}</p>
          </div>
        </div>
        <div className="flex items-center justify-between p-4">
          <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-700"><Clock size={14} /> {job.start} – {job.end}</span>
          <Button variant="ghost" className="py-2 px-3 text-xs"><Navigation size={14} /> Route</Button>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-slate-900">Task Checklist</p>
          <span className="text-xs font-semibold text-slate-500">{done}/{tasks.length} · {pct}%</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-[#22C55E] transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-3 space-y-1">
          {tasks.map((t) => (
            <button key={t.id} onClick={() => setTasks((p) => p.map((x) => x.id === t.id ? { ...x, done: !x.done } : x))} className="flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left hover:bg-slate-50">
              {t.done ? <CheckCircle2 size={20} className="text-[#22C55E]" /> : <Circle size={20} className="text-slate-300" />}
              <span className={t.done ? 'text-sm text-slate-400 line-through' : 'text-sm text-slate-700'}>{t.label}</span>
            </button>
          ))}
        </div>
      </Card>

      <Card className="p-4">
        <p className="text-sm font-bold text-slate-900">Crew ({workers.length})</p>
        <div className="mt-3 space-y-2">
          {workers.map((w) => (
            <div key={w.id} className="flex items-center gap-3">
              <Avatar src={w.avatar} size={36} />
              <div className="flex-1"><p className="text-sm font-semibold text-slate-900">{w.name}</p><p className="text-xs text-slate-500">{w.role}</p></div>
            </div>
          ))}
        </div>
        {role === 'supervisor' && <Button variant="ghost" className="mt-3 w-full text-xs">Reassign Workers</Button>}
      </Card>

      {role === 'worker' && (
        <Button variant="primary" className="w-full"><Camera size={18} /> Upload Photo Proof</Button>
      )}

      <Card className="p-4">
        <p className="text-sm font-bold text-slate-900">Notes & Instructions</p>
        <div className="mt-3 space-y-2">
          {notes.map((n, i) => (
            <div key={i} className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-700">{n}</div>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); if (note.trim()) { setNotes((p) => [...p, note]); setNote(''); } }} className="mt-3 flex gap-2">
          <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a note…" className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-400" />
          <Button type="submit" className="px-4"><Send size={16} /></Button>
        </form>
      </Card>
    </div>
  );
};
