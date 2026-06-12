import React from 'react';
import { ArrowLeft, Send, Pin, Megaphone, Hash, User, Mic, Plus } from 'lucide-react';
import { Card, Avatar, Button, LiveDot } from './ui';
import { CHANNELS, type Channel, type Message } from './data';

const KindIcon: React.FC<{ kind: Channel['kind'] }> = ({ kind }) => {
  if (kind === 'broadcast') return <Megaphone size={16} className="text-amber-500" />;
  if (kind === 'dm') return <User size={16} className="text-slate-400" />;
  return <Hash size={16} className="text-blue-500" />;
};

const Chat: React.FC<{ channel: Channel; onBack: () => void }> = ({ channel, onBack }) => {
  const [msgs, setMsgs] = React.useState<Message[]>(channel.messages);
  const [text, setText] = React.useState('');
  const endRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setMsgs((m) => [...m, { id: Date.now() + '', author: 'You', avatar: channel.messages[0]?.avatar || '', text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), mine: true }]);
    setText('');
  };
  const pinned = msgs.find((m) => m.pinned);
  return (
    <div className="flex h-[calc(100vh-200px)] flex-col">
      <div className="flex items-center gap-3 pb-3">
        <button onClick={onBack} className="rounded-full bg-slate-100 p-2"><ArrowLeft size={16} /></button>
        <KindIcon kind={channel.kind} />
        <div className="flex-1"><p className="text-sm font-bold text-slate-900">{channel.name}</p><p className="flex items-center gap-1 text-xs text-slate-400"><LiveDot color="#22C55E" /> active now</p></div>
      </div>
      {pinned && (
        <div className="mb-2 flex items-start gap-2 rounded-2xl bg-amber-50 p-3">
          <Pin size={14} className="mt-0.5 text-amber-500" />
          <div><p className="text-[11px] font-bold text-amber-600">Pinned</p><p className="text-xs text-slate-700">{pinned.text}</p></div>
        </div>
      )}
      <div className="flex-1 space-y-3 overflow-y-auto py-2">
        {msgs.map((m) => (
          <div key={m.id} className={`flex items-end gap-2 ${m.mine ? 'flex-row-reverse' : ''}`}>
            {!m.mine && <Avatar src={m.avatar} size={28} />}
            <div className={`max-w-[75%] ${m.mine ? 'items-end' : ''}`}>
              {!m.mine && <p className="mb-0.5 px-1 text-[11px] font-semibold text-slate-500">{m.author}</p>}
              <div className={`rounded-2xl px-3.5 py-2.5 text-sm ${m.mine ? 'bg-blue-600 text-white' : 'bg-white text-slate-800 shadow-sm'}`}>{m.text}</div>
              <p className={`mt-0.5 px-1 text-[10px] text-slate-400 ${m.mine ? 'text-right' : ''}`}>{m.time}</p>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <form onSubmit={send} className="flex items-center gap-2 pt-2">
        <button type="button" className="rounded-full bg-slate-100 p-3 text-slate-500"><Mic size={18} /></button>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Message…" className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-400" />
        <Button type="submit" className="px-4 py-3"><Send size={18} /></Button>
      </form>
    </div>
  );
};

export const Messages: React.FC = () => {
  const [open, setOpen] = React.useState<Channel | null>(null);
  if (open) return <Chat channel={open} onBack={() => setOpen(null)} />;
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-slate-900">Messages</h1>
        <button className="rounded-full bg-slate-900 p-2.5 text-white"><Plus size={18} /></button>
      </div>
      <button className="w-full"><Card className="flex items-center gap-3 border-amber-100 bg-amber-50 p-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-600"><Megaphone size={18} /></span>
        <div className="flex-1 text-left"><p className="text-sm font-bold text-slate-900">Emergency Broadcast</p><p className="text-xs text-slate-500">Alert all sites instantly</p></div>
      </Card></button>
      <Card className="divide-y divide-slate-100">
        {CHANNELS.map((c) => (
          <button key={c.id} onClick={() => setOpen(c)} className="flex w-full items-center gap-3 p-3.5 text-left hover:bg-slate-50">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100"><KindIcon kind={c.kind} /></span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between"><p className="text-sm font-bold text-slate-900">{c.name}</p><span className="text-xs text-slate-400">{c.time}</span></div>
              <p className="truncate text-xs text-slate-500">{c.last}</p>
            </div>
            {c.unread > 0 && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-[11px] font-bold text-white">{c.unread}</span>}
          </button>
        ))}
      </Card>
    </div>
  );
};
