import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  CheckCircle2,
  FileText,
  Filter,
  Handshake,
  Home,
  KeyRound,
  LayoutDashboard,
  MapPin,
  Receipt,
  Search,
  ShieldCheck,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';
import { flagshipProject } from '../data/projects';

const sampleListings = [
  {
    id: 'h1',
    title: 'Modern 2-Bedroom Apartment',
    type: 'Apartment',
    area: 'Sample District A',
    rooms: '2 Beds • 2 Baths',
    status: 'Available',
    gradient: 'from-sky-500/35 via-blue-600/25 to-indigo-700/35',
  },
  {
    id: 'h2',
    title: 'Family Compound Villa',
    type: 'Villa',
    area: 'Sample District B',
    rooms: '4 Beds • Garden',
    status: 'Request Open',
    gradient: 'from-violet-500/35 via-purple-600/25 to-blue-700/35',
  },
  {
    id: 'h3',
    title: 'Compact City Studio',
    type: 'Studio',
    area: 'Sample District C',
    rooms: '1 Bed • Balcony',
    status: 'Available',
    gradient: 'from-cyan-500/35 via-indigo-600/25 to-violet-700/35',
  },
];

const roleIcons = {
  admin: ShieldCheck,
  owner: KeyRound,
  broker: Handshake,
  tenant: Users,
};

export default function RentalMockup() {
  const [activeTab, setActiveTab] = useState('listings');
  const [activeRole, setActiveRole] = useState('admin');
  const [filterType, setFilterType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredListings = sampleListings.filter((item) => {
    const matchesType = filterType === 'All' || item.type === filterType;
    const matchesQuery =
      !searchQuery.trim() ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.area.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesQuery;
  });

  const currentRole =
    flagshipProject.roles.find((r) => r.id === activeRole) || flagshipProject.roles[0];

  const tabs = [
    { id: 'listings', label: 'Listings Preview', icon: Home },
    { id: 'roles', label: '4 Role Views', icon: LayoutDashboard },
    { id: 'payments', label: 'Payment Model', icon: Receipt },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-700/60 bg-[#070d1c] text-slate-100 shadow-[0_30px_70px_-24px_rgba(37,99,235,0.42)]">
      {/* Browser Mockup Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 bg-[#0a1226] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>

        <div className="hidden items-center gap-2 rounded-lg border border-slate-800 bg-[#050914] px-3 py-1 font-mono text-[11px] text-slate-400 sm:flex">
          <Building2 className="h-3 w-3 text-sky-400" />
          <span>rental-system.preview / academic-ui-mockup</span>
        </div>

        <span className="rounded-md border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-300">
          Illustrative Preview
        </span>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/70 bg-[#080f20] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-brand">
            <Home className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="font-display text-xs font-semibold tracking-wide text-white">
            HRMS Concept
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Mockup view switcher">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition ${
                  active
                    ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/40'
                    : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Panel Content */}
      <div className="min-h-[330px] p-4 sm:p-5">
        <AnimatePresence mode="wait">
          {activeTab === 'listings' && (
            <motion.div
              key="listings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {/* Search & Filter Row */}
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter illustrative listings..."
                    aria-label="Filter illustrative listings"
                    className="w-full rounded-lg border border-slate-800 bg-[#050914] py-2 pl-9 pr-3 text-xs text-slate-200 placeholder:text-slate-500 focus:border-sky-500/50 focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Filter className="mr-0.5 h-3.5 w-3.5 text-slate-500" />
                  {['All', 'Apartment', 'Villa', 'Studio'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFilterType(type)}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                        filterType === type
                          ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/35'
                          : 'bg-slate-900 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Property Cards */}
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {filteredListings.map((house) => (
                  <div
                    key={house.id}
                    className="group overflow-hidden rounded-xl border border-slate-800 bg-[#0b1327] transition hover:border-sky-400/40"
                  >
                    <div
                      className={`relative flex h-24 items-end justify-between bg-gradient-to-br ${house.gradient} p-3`}
                    >
                      {/* Architectural stylized house wireframe SVG */}
                      <svg
                        viewBox="0 0 120 60"
                        className="absolute right-2 top-2 h-14 w-24 text-white/20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        aria-hidden="true"
                      >
                        <path d="M18 52V28L48 10L78 28V52H18Z" />
                        <path d="M40 52V36H56V52" />
                        <path d="M78 52V22H106V52H78Z" />
                        <rect x="86" y="30" width="6" height="6" />
                        <rect x="96" y="30" width="6" height="6" />
                      </svg>
                      <span className="relative rounded-md bg-slate-950/70 px-2 py-0.5 font-mono text-[10px] text-sky-300 backdrop-blur">
                        {house.type}
                      </span>
                      <span className="relative rounded-md bg-emerald-500/20 px-2 py-0.5 font-mono text-[9px] text-emerald-300">
                        {house.status}
                      </span>
                    </div>
                    <div className="p-3">
                      <h4 className="font-display text-xs font-semibold text-white">
                        {house.title}
                      </h4>
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-slate-400">
                        <MapPin className="h-3 w-3 text-sky-400" />
                        {house.area}
                      </p>
                      <p className="mt-2 border-t border-slate-800/80 pt-2 font-mono text-[10px] text-slate-400">
                        {house.rooms}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {filteredListings.length === 0 && (
                <div className="mt-4 rounded-xl border border-dashed border-slate-800 py-8 text-center text-xs text-slate-400">
                  No illustrative sample listings match that filter.
                </div>
              )}

              <p className="mt-4 text-[11px] text-slate-500">
                Sample UI data only — illustrates planned tenant browsing, search, and filtering workflows.
              </p>
            </motion.div>
          )}

          {activeTab === 'roles' && (
            <motion.div
              key="roles"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {flagshipProject.roles.map((role) => {
                  const Icon = roleIcons[role.id] || UserCheck;
                  const active = role.id === activeRole;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setActiveRole(role.id)}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-medium transition ${
                        active
                          ? 'border-sky-400/50 bg-sky-500/15 text-white'
                          : 'border-slate-800 bg-[#0b1327] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 text-sky-400" />
                      <span>{role.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-2xl border border-slate-800 bg-[#0b1327] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.18em] text-sky-400 uppercase">
                      Role Workspace Preview
                    </p>
                    <h4 className="mt-1 font-display text-lg font-bold text-white">
                      {currentRole.name} —{' '}
                      <span className="font-normal text-slate-300">{currentRole.tagline}</span>
                    </h4>
                  </div>
                  <span
                    className={`rounded-lg bg-gradient-to-r ${currentRole.color} px-2.5 py-1 font-mono text-[10px] font-semibold text-white`}
                  >
                    Planned Role
                  </span>
                </div>

                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {currentRole.responsibilities.map((task) => (
                    <li
                      key={task}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-[#060c1b] p-3 text-xs text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}

          {activeTab === 'payments' && (
            <motion.div
              key="payments"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <div className="rounded-xl border border-violet-500/25 bg-violet-500/10 px-3.5 py-2.5 text-[11px] text-violet-200">
                <span className="font-semibold">Conceptual Model Only:</span> Explores how owner
                listing payments, brokerage coordination, and tenant rental payment records can be
                organized. No live payment gateway is claimed.
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {flagshipProject.paymentModelNote.flows.map((flow, i) => {
                  const Icons = [FileText, Wallet, Handshake];
                  const Icon = Icons[i] || Receipt;
                  return (
                    <div
                      key={flow.label}
                      className="flex flex-col rounded-xl border border-slate-800 bg-[#0b1327] p-4"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-500/10 text-sky-400">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h4 className="mt-3 font-display text-sm font-semibold text-white">
                        {flow.label}
                      </h4>
                      <p className="mt-1 font-mono text-[10px] text-sky-300">{flow.parties}</p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">{flow.detail}</p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
