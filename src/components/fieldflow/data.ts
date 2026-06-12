export const COLORS = {
  primary: '#2563EB',
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',
  bg: '#F8FAFC',
  surface: '#FFFFFF',
  text: '#0F172A',
  textSec: '#64748B',
};

export const AVATARS = [
  'https://d64gsuwffb70l.cloudfront.net/6a2c71f91ce85c857a709cb3_1781297804475_1d5b7722.png',
  'https://d64gsuwffb70l.cloudfront.net/6a2c71f91ce85c857a709cb3_1781297804585_82751feb.png',
  'https://d64gsuwffb70l.cloudfront.net/6a2c71f91ce85c857a709cb3_1781297804033_fc319ea3.png',
  'https://d64gsuwffb70l.cloudfront.net/6a2c71f91ce85c857a709cb3_1781297802190_f5bda1b4.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6a2c71f91ce85c857a709cb3_1781297808032_56a73d18.png',
  'https://d64gsuwffb70l.cloudfront.net/6a2c71f91ce85c857a709cb3_1781297805032_3e689215.jpg',
];

export const MAP_IMG =
  'https://d64gsuwffb70l.cloudfront.net/6a2c71f91ce85c857a709cb3_1781297784137_e3d4c0b3.png';

export type WorkerStatus = 'onsite' | 'late' | 'checkedin' | 'notstarted';
export type Priority = 'high' | 'medium' | 'low';
export type JobStatus = 'active' | 'scheduled' | 'completed';

export interface Worker {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: WorkerStatus;
  site: string;
  distance: string;
  checkIn?: string;
}

export interface Task {
  id: string;
  label: string;
  done: boolean;
}

export interface Job {
  id: string;
  title: string;
  site: string;
  address: string;
  start: string;
  end: string;
  priority: Priority;
  status: JobStatus;
  workers: string[];
  instructions: string;
  tasks: Task[];
  lat: number;
  lng: number;
}

export const WORKERS: Worker[] = [
  { id: 'w1', name: 'Marcus Reid', role: 'Foreman', avatar: AVATARS[0], status: 'onsite', site: 'Harbor Tower', distance: '0.2 mi', checkIn: '07:02' },
  { id: 'w2', name: 'Diego Alvarez', role: 'Electrician', avatar: AVATARS[1], status: 'onsite', site: 'Harbor Tower', distance: '0.3 mi', checkIn: '07:14' },
  { id: 'w3', name: 'Tariq Bell', role: 'Welder', avatar: AVATARS[2], status: 'late', site: 'Westgate Plaza', distance: '4.1 mi' },
  { id: 'w4', name: 'Sam Okoye', role: 'Crane Op', avatar: AVATARS[3], status: 'checkedin', site: 'Riverside Depot', distance: '1.1 mi', checkIn: '06:58' },
  { id: 'w5', name: 'Leon Park', role: 'Laborer', avatar: AVATARS[4], status: 'notstarted', site: 'Westgate Plaza', distance: '2.8 mi' },
  { id: 'w6', name: 'Omar Said', role: 'Plumber', avatar: AVATARS[5], status: 'onsite', site: 'Riverside Depot', distance: '0.5 mi', checkIn: '07:20' },
  { id: 'w7', name: 'Eli Frost', role: 'Carpenter', avatar: AVATARS[0], status: 'late', site: 'North Yard', distance: '6.2 mi' },
  { id: 'w8', name: 'Raj Mehta', role: 'Mason', avatar: AVATARS[1], status: 'checkedin', site: 'Harbor Tower', distance: '0.9 mi', checkIn: '07:05' },
  { id: 'w9', name: 'Cole Banks', role: 'Painter', avatar: AVATARS[2], status: 'notstarted', site: 'North Yard', distance: '3.4 mi' },
  { id: 'w10', name: 'Ibrahim Cruz', role: 'Rigger', avatar: AVATARS[3], status: 'onsite', site: 'Westgate Plaza', distance: '0.1 mi', checkIn: '06:45' },
];

export const JOBS: Job[] = [
  {
    id: 'j1', title: 'Tower Crane Assembly', site: 'Harbor Tower', address: '440 Dockside Ave',
    start: '07:00', end: '15:30', priority: 'high', status: 'active', workers: ['w1', 'w2', 'w8'],
    instructions: 'PPE mandatory. Stage materials at Bay 3. Coordinate with lift operator before any swing.',
    tasks: [
      { id: 't1', label: 'Inspect rigging gear', done: true },
      { id: 't2', label: 'Section assembly A–C', done: true },
      { id: 't3', label: 'Tension cable run', done: false },
      { id: 't4', label: 'Safety sign-off', done: false },
    ], lat: 32, lng: 28,
  },
  {
    id: 'j2', title: 'Electrical Rough-In', site: 'Westgate Plaza', address: '12 Commerce Blvd',
    start: '08:00', end: '16:00', priority: 'medium', status: 'active', workers: ['w3', 'w10'],
    instructions: 'Pull permits before panel work. Label all circuits.',
    tasks: [
      { id: 't1', label: 'Run conduit floors 1–2', done: true },
      { id: 't2', label: 'Mount panel boxes', done: false },
      { id: 't3', label: 'Inspection prep', done: false },
    ], lat: 58, lng: 62,
  },
  {
    id: 'j3', title: 'Loading Dock Repair', site: 'Riverside Depot', address: '901 River Rd',
    start: '06:30', end: '14:00', priority: 'high', status: 'active', workers: ['w4', 'w6'],
    instructions: 'Heavy equipment on site. Cordon off zone B.',
    tasks: [
      { id: 't1', label: 'Demo old concrete', done: true },
      { id: 't2', label: 'Pour new slab', done: false },
    ], lat: 44, lng: 40,
  },
  {
    id: 'j4', title: 'Site Survey & Staging', site: 'North Yard', address: '77 Industrial Pkwy',
    start: '09:00', end: '13:00', priority: 'low', status: 'scheduled', workers: ['w7', 'w9'],
    instructions: 'Mark utility lines. Photograph staging area.',
    tasks: [{ id: 't1', label: 'GPS boundary walk', done: false }], lat: 70, lng: 22,
  },
  {
    id: 'j5', title: 'Facade Inspection', site: 'Harbor Tower', address: '440 Dockside Ave',
    start: '13:00', end: '17:00', priority: 'medium', status: 'scheduled', workers: ['w5'],
    instructions: 'Drone survey of west elevation.',
    tasks: [{ id: 't1', label: 'Pre-flight checklist', done: false }], lat: 36, lng: 30,
  },
];

export interface Message {
  id: string;
  author: string;
  avatar: string;
  text: string;
  time: string;
  mine?: boolean;
  pinned?: boolean;
}

export interface Channel {
  id: string;
  name: string;
  kind: 'site' | 'dm' | 'broadcast';
  last: string;
  time: string;
  unread: number;
  messages: Message[];
}

export const CHANNELS: Channel[] = [
  {
    id: 'c1', name: 'Harbor Tower', kind: 'site', last: 'Crane section C is up', time: '2m', unread: 3,
    messages: [
      { id: 'm1', author: 'Marcus Reid', avatar: AVATARS[0], text: 'Morning crew. Lift starts in 10.', time: '06:52', pinned: true },
      { id: 'm2', author: 'Diego Alvarez', avatar: AVATARS[1], text: 'Rigging checked, all green.', time: '07:01' },
      { id: 'm3', author: 'You', avatar: AVATARS[2], text: 'Copy. Stay clear of Bay 3.', time: '07:03', mine: true },
      { id: 'm4', author: 'Raj Mehta', avatar: AVATARS[1], text: 'Crane section C is up', time: '09:14' },
    ],
  },
  {
    id: 'c2', name: 'Westgate Plaza', kind: 'site', last: 'Permit cleared', time: '18m', unread: 0,
    messages: [
      { id: 'm1', author: 'Ibrahim Cruz', avatar: AVATARS[3], text: 'Permit cleared, starting panels.', time: '08:40' },
    ],
  },
  {
    id: 'c3', name: 'Ops Broadcast', kind: 'broadcast', last: 'Storm warning 3PM — secure loads', time: '1h', unread: 1,
    messages: [
      { id: 'm1', author: 'Dispatch', avatar: AVATARS[4], text: 'Storm warning 3PM — secure all loose loads and tarps.', time: '08:10', pinned: true },
    ],
  },
  {
    id: 'c4', name: 'Tariq Bell', kind: 'dm', last: 'Running 15 late, traffic', time: '24m', unread: 1,
    messages: [
      { id: 'm1', author: 'Tariq Bell', avatar: AVATARS[2], text: 'Running 15 late, traffic on the bridge.', time: '07:30' },
    ],
  },
];

export const STATUS_META: Record<WorkerStatus, { label: string; color: string; bg: string }> = {
  onsite: { label: 'On Site', color: '#22C55E', bg: '#DCFCE7' },
  checkedin: { label: 'Checked In', color: '#2563EB', bg: '#DBEAFE' },
  late: { label: 'Late', color: '#EF4444', bg: '#FEE2E2' },
  notstarted: { label: 'Not Started', color: '#64748B', bg: '#F1F5F9' },
};

export const PRIORITY_META: Record<Priority, { label: string; color: string; bg: string }> = {
  high: { label: 'High', color: '#EF4444', bg: '#FEE2E2' },
  medium: { label: 'Medium', color: '#F59E0B', bg: '#FEF3C7' },
  low: { label: 'Low', color: '#22C55E', bg: '#DCFCE7' },
};
