import React from 'react';
import { Settings, Bell, Shield, LogOut, ChevronRight, Award, MapPin, Clock, TrendingUp, Users } from 'lucide-react';
import { Card, Avatar, Button, Badge } from './ui';
import { AVATARS } from './data';
import { useAuth } from '@/contexts/AuthContext';

export const Profile: React.FC<{ view: 'supervisor' | 'worker' }> = ({ view }) => {
  const { profile, signOut } = useAuth();
  const role = profile?.role ?? 'worker';
  const name = profile?.full_name ?? 'User';
  const site = profile?.site ?? 'Unassigned';

  const stats = view === 'supervisor'
    ? [{ i: <Users size={16} />, v: '42', l: 'Team' }, { i: <MapPin size={16} />, v: '4', l: 'Sites' }, { i: <TrendingUp size={16} />, v: '96%', l: 'On-time' }]
    : [{ i: <Clock size={16} />, v: '168h', l: 'This month' }, { i: <Award size={16} />, v: '24', l: 'Jobs done' }, { i: <TrendingUp size={16} />, v: '99%', l: 'Attendance' }];

  const roleColor: Record<string, { c: string; b: string }> = {
    worker: { c: '#2563EB', b: '#DBEAFE' }, supervisor: { c: '#22C55E', b: '#DCFCE7' }, admin: { c: '#8B5CF6', b: '#EDE9FE' },
  };

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-extrabold text-slate-900">Profile</h1>
      <Card className="overflow-hidden">
        <div className="h-20 bg-gradient-to-r from-blue-600 to-indigo-600" />
        <div className="px-5 pb-5">
          <Avatar src={AVATARS[0]} size={72} ring />
          <div className="-mt-2 flex items-end justify-between">
            <div className="mt-2">
              <h2 className="text-lg font-extrabold text-slate-900">{name}</h2>
              <p className="flex items-center gap-1 text-sm text-slate-500"><MapPin size={12} /> {site}</p>
            </div>
            <Badge label={role.charAt(0).toUpperCase() + role.slice(1)} color={roleColor[role].c} bg={roleColor[role].b} />
          </div>
          <p className="mt-2 text-xs text-slate-400">{profile?.email}</p>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-3">
        {stats.map((s) => (
          <Card key={s.l} className="p-4 text-center">
            <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">{s.i}</span>
            <p className="mt-2 text-lg font-extrabold text-slate-900">{s.v}</p>
            <p className="text-[11px] text-slate-500">{s.l}</p>
          </Card>
        ))}
      </div>

      <Card className="divide-y divide-slate-100">
        {[{ i: <Bell size={18} />, l: 'Notifications' }, { i: <Shield size={18} />, l: 'Privacy & GPS' }, { i: <Settings size={18} />, l: 'Settings' }].map((r) => (
          <button key={r.l} className="flex w-full items-center gap-3 p-4 text-left hover:bg-slate-50">
            <span className="text-slate-400">{r.i}</span>
            <span className="flex-1 text-sm font-medium text-slate-700">{r.l}</span>
            <ChevronRight size={16} className="text-slate-300" />
          </button>
        ))}
      </Card>

      <Button variant="ghost" className="w-full text-red-500" onClick={() => signOut()}><LogOut size={16} /> Sign Out</Button>
      <p className="pb-2 text-center text-xs text-slate-400">FieldFlow v1.0 · Workforce Command</p>
    </div>
  );
};
