import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  ArrowLeft,
  Check,
  Download,
  ExternalLink,
  Globe2,
  Loader2,
  LogOut,
  Mail,
  MessageCircle,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Users,
  FileSpreadsheet,
} from 'lucide-react';
import {
  auth,
  LEADER_OWNER_EMAIL,
  signInLeaderWithGoogle,
  signOutLeader,
} from '../services/firebase';
import {
  deleteLeadRecord,
  deleteVisitorRecord,
  LeadRecord,
  LeadStatus,
  subscribeLeaderLeads,
  subscribeLeaderVisitors,
  updateLeadRecord,
  updateVisitorStatus,
  VisitorRecord,
  VisitorStatus,
} from '../services/leadService';
import { ContactChannelsBlock } from './ContactChannelsBlock';

interface LeaderDeskPageProps {
  onBackHome: () => void;
}

type DeskTab = 'leads' | 'visitors';

function formatTimestamp(ts?: { toDate?: () => Date } | null): string {
  if (!ts || typeof ts.toDate !== 'function') return 'Just now';
  try {
    return ts.toDate().toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return '—';
  }
}

function buildWhatsAppHref(rawPhone: string): string {
  const digits = rawPhone.replace(/[^\d]/g, '');
  if (!digits) return '';
  return `https://wa.me/${digits}`;
}

function escapeCsvCell(val: unknown): string {
  const s = String(val ?? '');
  return `"${s.replace(/"/g, '""')}"`;
}

export function LeaderDeskPage({ onBackHome }: LeaderDeskPageProps) {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [tab, setTab] = useState<DeskTab>('leads');
  const [visitors, setVisitors] = useState<VisitorRecord[]>([]);
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [dataError, setDataError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [leadStatusFilter, setLeadStatusFilter] = useState<'all' | LeadStatus>('all');
  const [visitorStatusFilter, setVisitorStatusFilter] = useState<'all' | VisitorStatus>('all');

  const [draftNotes, setDraftNotes] = useState<Record<string, string>>({});
  const [draftLeadStatus, setDraftLeadStatus] = useState<Record<string, LeadStatus>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedToastId, setSavedToastId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  const isVerifiedLeader =
    Boolean(user) &&
    Boolean(user?.emailVerified) &&
    user?.email?.toLowerCase() === LEADER_OWNER_EMAIL.toLowerCase();

  // Only subscribe to Firestore collections AFTER verified leader authentication
  useEffect(() => {
    if (!isVerifiedLeader) {
      setVisitors([]);
      setLeads([]);
      return;
    }

    setDataError(null);
    const unsubVisitors = subscribeLeaderVisitors(
      (rows) => setVisitors(rows),
      (err) =>
        setDataError(
          err instanceof Error ? err.message : 'Unable to load visitor logs.'
        )
    );
    const unsubLeads = subscribeLeaderLeads(
      (rows) => setLeads(rows),
      (err) =>
        setDataError(
          err instanceof Error ? err.message : 'Unable to load commercial leads.'
        )
    );

    return () => {
      unsubVisitors();
      unsubLeads();
    };
  }, [isVerifiedLeader]);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      await signInLeaderWithGoogle();
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : 'Google sign-in popup was closed or blocked.'
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSaveLead = async (lead: LeadRecord) => {
    const nextStatus = draftLeadStatus[lead.leadId] ?? lead.status;
    const nextNotes = draftNotes[lead.leadId] ?? lead.adminNotes ?? '';
    setSavingId(lead.leadId);
    try {
      await updateLeadRecord(lead.leadId, {
        status: nextStatus,
        adminNotes: nextNotes,
      });
      setSavedToastId(lead.leadId);
      setTimeout(() => {
        setSavedToastId((curr) => (curr === lead.leadId ? null : curr));
      }, 2000);
    } catch (err) {
      setDataError(
        err instanceof Error ? err.message : 'Could not update lead.'
      );
    } finally {
      setSavingId(null);
    }
  };

  const handleVisitorStatusChange = async (
    visitorId: string,
    status: VisitorStatus
  ) => {
    setSavingId(visitorId);
    try {
      await updateVisitorStatus(visitorId, status);
    } catch (err) {
      setDataError(
        err instanceof Error ? err.message : 'Could not update visitor status.'
      );
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    setSavingId(leadId);
    try {
      await deleteLeadRecord(leadId);
      setConfirmDeleteId(null);
    } catch (err) {
      setDataError(
        err instanceof Error ? err.message : 'Could not delete lead.'
      );
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteVisitor = async (visitorId: string) => {
    setSavingId(visitorId);
    try {
      await deleteVisitorRecord(visitorId);
      setConfirmDeleteId(null);
    } catch (err) {
      setDataError(
        err instanceof Error ? err.message : 'Could not delete visitor.'
      );
    } finally {
      setSavingId(null);
    }
  };

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((l) => {
      if (leadStatusFilter !== 'all' && l.status !== leadStatusFilter)
        return false;
      if (!q) return true;
      return [
        l.contactName,
        l.companyName,
        l.email,
        l.phone,
        l.country,
        l.category,
        l.variant,
        l.hsCode,
        l.notes,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [leads, searchQuery, leadStatusFilter]);

  const filteredVisitors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visitors.filter((v) => {
      if (visitorStatusFilter !== 'all' && v.status !== visitorStatusFilter)
        return false;
      if (!q) return true;
      return [
        v.fullName,
        v.company,
        v.email,
        v.phone,
        v.country,
        v.buyerRole,
        v.interestedProduct,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [visitors, searchQuery, visitorStatusFilter]);

  const stats = useMemo(() => {
    const countrySet = new Set<string>();
    visitors.forEach((v) => v.country && countrySet.add(v.country.trim().toUpperCase()));
    leads.forEach((l) => l.country && countrySet.add(l.country.trim().toUpperCase()));
    return {
      totalVisitors: visitors.length,
      totalLeads: leads.length,
      newLeads: leads.filter((l) => l.status === 'new').length,
      countries: countrySet.size,
    };
  }, [visitors, leads]);

  const exportCsv = (kind: 'leads' | 'visitors') => {
    let csv = '';
    let filename = '';
    if (kind === 'leads') {
      const headers = [
        'Lead ID',
        'Created',
        'Status',
        'Source',
        'Buyer Type',
        'Contact Name',
        'Company',
        'Email',
        'Phone',
        'Country',
        'Category',
        'Variant',
        'HS Code',
        'Volume',
        'Notes',
        'Admin Notes',
      ];
      const rows = leads.map((l) =>
        [
          l.leadId,
          formatTimestamp(l.createdAt),
          l.status,
          l.source,
          l.buyerType,
          l.contactName,
          l.companyName,
          l.email,
          l.phone,
          l.country,
          l.category,
          l.variant,
          l.hsCode,
          l.volume,
          l.notes,
          l.adminNotes,
        ]
          .map(escapeCsvCell)
          .join(',')
      );
      csv = [headers.join(','), ...rows].join('\n');
      filename = `orbit-commercial-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    } else {
      const headers = [
        'Visitor ID',
        'Checked In',
        'Status',
        'Full Name',
        'Email',
        'Phone',
        'Company',
        'Country',
        'Role',
        'Interested Product',
        'Language',
      ];
      const rows = visitors.map((v) =>
        [
          v.visitorId,
          formatTimestamp(v.createdAt),
          v.status,
          v.fullName,
          v.email,
          v.phone,
          v.company,
          v.country,
          v.buyerRole,
          v.interestedProduct,
          v.language,
        ]
          .map(escapeCsvCell)
          .join(',')
      );
      csv = [headers.join(','), ...rows].join('\n');
      filename = `orbit-visitors-${new Date().toISOString().slice(0, 10)}.csv`;
    }
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full h-screen overflow-y-auto orbit-scroll bg-[#040817] text-[#F5F2EB] pt-[74px] pb-16">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-6">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#F2C464]/20">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="text-xs font-medium text-[#F4D38B] hover:text-white inline-flex items-center gap-1.5 mb-2 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to 3D Universe</span>
            </button>
            <h1 className="font-serif italic text-3xl sm:text-4xl font-semibold text-[#F4D38B] flex items-center gap-2.5">
              <ShieldAlert className="w-7 h-7 text-[#F2C464]" />
              <span>ORBIT Leader Desk</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#F5F2EB]/72 mt-1">
              Live Visitor Check-Ins, Commercial Quote Enquiries & Direct Trade Follow-Up
            </p>
          </div>

          {user && (
            <div className="flex items-center gap-3 bg-[#071128] border border-[#F2C464]/30 rounded-xl px-4 py-2.5">
              <div className="text-right">
                <p className="text-xs font-semibold text-white truncate max-w-[200px]">
                  {user.displayName || user.email}
                </p>
                <p className="text-[11px] text-[#48A97B] truncate max-w-[200px]">
                  {isVerifiedLeader ? 'Verified Leader Access' : 'Unauthorized Account'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => signOutLeader()}
                className="px-3 py-1.5 rounded-lg border border-white/15 hover:border-[#F2C464] text-xs font-medium text-[#F5F2EB]/85 hover:text-white flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>

        {/* Auth Gate States */}
        {!authReady ? (
          <div className="py-20 text-center text-sm text-[#F5F2EB]/70 flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-[#F2C464]" />
            <span>Verifying Leader Session...</span>
          </div>
        ) : !isVerifiedLeader ? (
          <div className="max-w-lg mx-auto my-8 rounded-2xl bg-[#071128] border border-[#F2C464]/40 p-7 text-center space-y-4 shadow-2xl">
            <ShieldCheck className="w-12 h-12 text-[#F2C464] mx-auto" />
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              Leader Authentication Required
            </h2>
            {user ? (
              <div className="p-3 rounded-xl bg-amber-950/60 border border-amber-400/40 text-xs text-amber-200 leading-relaxed">
                Signed in as <strong>{user.email}</strong>. Only the authorized ORBIT Leader account (<strong>{LEADER_OWNER_EMAIL}</strong>) can view and manage visitor and commercial buyer records.
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-[#F5F2EB]/78 leading-relaxed">
                Sign in with your verified Google account (<strong>{LEADER_OWNER_EMAIL}</strong>) to view every visitor registration and quotation lead submitted on ORBIT Natural Foods.
              </p>
            )}

            {authError && (
              <div className="p-3 rounded-lg bg-red-950/75 border border-red-400/50 text-xs text-red-200">
                {authError}
              </div>
            )}

            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                disabled={authLoading}
                onClick={handleGoogleSignIn}
                className="orbit-btn-gold px-6 py-3 rounded-full text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {authLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>
                  {user ? 'Switch Google Account' : 'Sign In with Google'}
                </span>
              </button>
              {user && (
                <button
                  type="button"
                  onClick={() => signOutLeader()}
                  className="px-5 py-3 rounded-full border border-white/20 text-xs font-semibold text-[#F5F2EB] cursor-pointer"
                >
                  Sign Out
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            {dataError && (
              <div className="p-3.5 rounded-xl bg-red-950/70 border border-red-400/50 text-xs text-red-200">
                {dataError}
              </div>
            )}

            {/* KPI Overview Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: 'Commercial Leads',
                  value: stats.totalLeads,
                  sub: `${stats.newLeads} awaiting review`,
                  icon: FileSpreadsheet,
                },
                {
                  label: 'Captured Visitors',
                  value: stats.totalVisitors,
                  sub: 'Landing gate check-ins',
                  icon: Users,
                },
                {
                  label: 'Countries Represented',
                  value: stats.countries,
                  sub: 'Unique buyer origins',
                  icon: Globe2,
                },
                {
                  label: 'Unactioned New Quotes',
                  value: stats.newLeads,
                  sub: 'Priority response queue',
                  icon: ShieldCheck,
                },
              ].map((kpi) => {
                const Icon = kpi.icon;
                return (
                  <div
                    key={kpi.label}
                    className="p-4 sm:p-5 rounded-2xl bg-[#071128] border border-[#F2C464]/25 flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#F5F2EB]/60">
                        {kpi.label}
                      </p>
                      <p className="font-mono text-2xl sm:text-3xl font-bold text-[#F4D38B] mt-1 tabular-nums">
                        {kpi.value}
                      </p>
                      <p className="text-[11px] text-[#48A97B] mt-0.5">{kpi.sub}</p>
                    </div>
                    <span className="w-9 h-9 rounded-xl bg-[#0D1A3A] border border-[#F2C464]/35 flex items-center justify-center text-[#F2C464] shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Desk Controls Bar: Tabs, Search, Filter & CSV Export */}
            <div className="p-4 rounded-2xl bg-[#071128] border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTab('leads')}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    tab === 'leads'
                      ? 'bg-[#F2C464] text-[#050814]'
                      : 'bg-[#040817] border border-white/15 text-[#F5F2EB]/80 hover:text-white'
                  }`}
                >
                  Commercial Quotes & Leads ({leads.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTab('visitors')}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    tab === 'visitors'
                      ? 'bg-[#F2C464] text-[#050814]'
                      : 'bg-[#040817] border border-white/15 text-[#F5F2EB]/80 hover:text-white'
                  }`}
                >
                  Visitor Check-Ins ({visitors.length})
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 sm:flex-none sm:w-64">
                  <Search className="w-3.5 h-3.5 text-[#F2C464] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search name, company, country, HS..."
                    className="w-full pl-8 pr-3 py-2 rounded-lg bg-[#040817] border border-white/15 focus:border-[#F2C464] text-xs text-white outline-none"
                  />
                </div>

                {tab === 'leads' ? (
                  <select
                    aria-label="Filter leads by status"
                    value={leadStatusFilter}
                    onChange={(e) =>
                      setLeadStatusFilter(e.target.value as 'all' | LeadStatus)
                    }
                    className="px-3 py-2 rounded-lg bg-[#040817] border border-white/15 text-xs text-white outline-none"
                  >
                    <option value="all">All Statuses</option>
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="quoted">Quoted</option>
                    <option value="closed">Closed</option>
                  </select>
                ) : (
                  <select
                    aria-label="Filter visitors by status"
                    value={visitorStatusFilter}
                    onChange={(e) =>
                      setVisitorStatusFilter(
                        e.target.value as 'all' | VisitorStatus
                      )
                    }
                    className="px-3 py-2 rounded-lg bg-[#040817] border border-white/15 text-xs text-white outline-none"
                  >
                    <option value="all">All Statuses</option>
                    <option value="new">New</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="converted">Converted</option>
                  </select>
                )}

                <button
                  type="button"
                  onClick={() => exportCsv(tab)}
                  className="px-3.5 py-2 rounded-lg bg-[#0B291E] hover:bg-[#123B2B] border border-[#48A97B]/50 text-xs font-semibold text-[#D6F5E5] flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* Leads Tab Content */}
            {tab === 'leads' && (
              <div className="space-y-4">
                {filteredLeads.length === 0 ? (
                  <div className="p-10 rounded-2xl bg-[#071128] border border-white/10 text-center text-sm text-[#F5F2EB]/65">
                    No commercial quotation requests match your current filter.
                  </div>
                ) : (
                  filteredLeads.map((lead) => {
                    const currentStatus =
                      draftLeadStatus[lead.leadId] ?? lead.status;
                    const currentNotes =
                      draftNotes[lead.leadId] ?? lead.adminNotes ?? '';
                    const waHref = buildWhatsAppHref(lead.phone);
                    const isDeleting = confirmDeleteId === lead.leadId;

                    return (
                      <article
                        key={lead.leadId}
                        className="p-5 rounded-2xl bg-[#071128] border border-[#F2C464]/25 space-y-4 shadow-lg"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#0D1A3A] border border-[#F2C464]/35 text-[#F4D38B]">
                                {lead.leadId}
                              </span>
                              <span className="text-[11px] text-[#48A97B] font-semibold">
                                {lead.buyerType} · via {lead.source}
                              </span>
                              <span className="text-[11px] text-[#F5F2EB]/55">
                                {formatTimestamp(lead.createdAt)}
                              </span>
                            </div>

                            <h3 className="font-serif text-xl font-semibold text-white">
                              {lead.contactName}{' '}
                              <span className="text-sm font-sans font-normal text-[#F5F2EB]/75">
                                · {lead.companyName} ({lead.country})
                              </span>
                            </h3>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <a
                              href={`mailto:${lead.email}`}
                              className="px-3 py-1.5 rounded-lg bg-[#040817] border border-white/15 hover:border-[#F2C464] text-xs text-[#F5F2EB] inline-flex items-center gap-1.5"
                            >
                              <Mail className="w-3.5 h-3.5 text-[#F2C464]" />
                              <span>{lead.email}</span>
                            </a>
                            {waHref && (
                              <a
                                href={waHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1.5 rounded-lg bg-[#0B291E] border border-[#25D366]/45 text-xs font-medium text-[#D6F5E5] inline-flex items-center gap-1.5"
                              >
                                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                                <span>{lead.phone}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-4 gap-3 p-3.5 rounded-xl bg-[#040817] border border-white/8 text-xs">
                          <div>
                            <p className="text-[#F5F2EB]/55">Ingredient</p>
                            <p className="font-semibold text-[#F4D38B] mt-0.5">
                              {lead.category || 'General'}
                            </p>
                          </div>
                          <div>
                            <p className="text-[#F5F2EB]/55">Variant</p>
                            <p className="font-semibold text-white mt-0.5">
                              {lead.variant || '—'}
                            </p>
                          </div>
                          <div>
                            <p className="text-[#F5F2EB]/55">ITC-HS Code</p>
                            <p className="font-mono text-[#F4D38B] mt-0.5">
                              {lead.hsCode || '—'}
                            </p>
                          </div>
                          <div>
                            <p className="text-[#F5F2EB]/55">Target Volume</p>
                            <p className="font-semibold text-white mt-0.5">
                              {lead.volume || '—'}
                            </p>
                          </div>
                          {lead.notes && (
                            <div className="sm:col-span-4 pt-2 border-t border-white/10">
                              <p className="text-[#F5F2EB]/55">Buyer Notes:</p>
                              <p className="text-[#F5F2EB]/85 mt-0.5 leading-relaxed">
                                {lead.notes}
                              </p>
                            </div>
                          )}
                        </div>

                        {/* Triage Row */}
                        <div className="flex flex-col md:flex-row md:items-center gap-3">
                          <select
                            aria-label={`Status for ${lead.contactName}`}
                            value={currentStatus}
                            onChange={(e) =>
                              setDraftLeadStatus((prev) => ({
                                ...prev,
                                [lead.leadId]: e.target.value as LeadStatus,
                              }))
                            }
                            className="px-3 py-2 rounded-lg bg-[#040817] border border-[#F2C464]/35 text-xs font-semibold text-[#F4D38B] outline-none"
                          >
                            <option value="new">Status: New</option>
                            <option value="contacted">Status: Contacted</option>
                            <option value="quoted">Status: Quoted</option>
                            <option value="closed">Status: Closed</option>
                          </select>

                          <input
                            value={currentNotes}
                            onChange={(e) =>
                              setDraftNotes((prev) => ({
                                ...prev,
                                [lead.leadId]: e.target.value,
                              }))
                            }
                            placeholder="Add leader follow-up notes, pricing quoted, sample tracking..."
                            className="flex-1 px-3 py-2 rounded-lg bg-[#040817] border border-white/15 focus:border-[#F2C464] text-xs text-white outline-none"
                          />

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              disabled={savingId === lead.leadId}
                              onClick={() => handleSaveLead(lead)}
                              className="px-4 py-2 rounded-lg bg-[#F2C464] hover:bg-[#FFE39D] text-[#050814] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                            >
                              {savingId === lead.leadId ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : savedToastId === lead.leadId ? (
                                <Check className="w-3.5 h-3.5" />
                              ) : null}
                              <span>
                                {savedToastId === lead.leadId ? 'Saved' : 'Save Update'}
                              </span>
                            </button>

                            {isDeleting ? (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteLead(lead.leadId)}
                                  className="px-2.5 py-2 rounded-lg bg-red-600 text-white text-xs font-bold cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="px-2.5 py-2 rounded-lg border border-white/15 text-xs text-[#F5F2EB] cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(lead.leadId)}
                                aria-label="Delete lead"
                                className="p-2 rounded-lg border border-white/15 hover:border-red-400/60 text-[#F5F2EB]/65 hover:text-red-300 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            )}

            {/* Visitors Tab Content */}
            {tab === 'visitors' && (
              <div className="space-y-3">
                {filteredVisitors.length === 0 ? (
                  <div className="p-10 rounded-2xl bg-[#071128] border border-white/10 text-center text-sm text-[#F5F2EB]/65">
                    No visitor registrations match your current filter.
                  </div>
                ) : (
                  filteredVisitors.map((v) => {
                    const waHref = buildWhatsAppHref(v.phone);
                    const isDeleting = confirmDeleteId === v.visitorId;
                    return (
                      <article
                        key={v.visitorId}
                        className="p-4 sm:p-5 rounded-2xl bg-[#071128] border border-white/12 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[11px]">
                            <span className="font-mono text-[#F2C464]">
                              {v.language}
                            </span>
                            <span className="text-[#48A97B] font-semibold">
                              {v.buyerRole}
                            </span>
                            <span className="text-[#F5F2EB]/55">
                              · {formatTimestamp(v.createdAt)}
                            </span>
                          </div>
                          <h3 className="font-serif text-lg sm:text-xl font-semibold text-white">
                            {v.fullName}{' '}
                            <span className="text-xs font-sans font-normal text-[#F5F2EB]/75">
                              {v.company ? `· ${v.company}` : ''} · {v.country}
                            </span>
                          </h3>
                          <p className="text-xs text-[#F5F2EB]/80">
                            Interest:{' '}
                            <strong className="text-[#F4D38B]">
                              {v.interestedProduct}
                            </strong>
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <a
                            href={`mailto:${v.email}`}
                            className="px-3 py-1.5 rounded-lg bg-[#040817] border border-white/15 hover:border-[#F2C464] text-xs text-[#F5F2EB] inline-flex items-center gap-1.5"
                          >
                            <Mail className="w-3.5 h-3.5 text-[#F2C464]" />
                            <span>{v.email}</span>
                          </a>

                          {waHref && (
                            <a
                              href={waHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1.5 rounded-lg bg-[#0B291E] border border-[#25D366]/45 text-xs text-[#D6F5E5] inline-flex items-center gap-1.5"
                            >
                              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                              <span>{v.phone}</span>
                            </a>
                          )}

                          <select
                            aria-label={`Visitor status for ${v.fullName}`}
                            value={v.status}
                            disabled={savingId === v.visitorId}
                            onChange={(e) =>
                              handleVisitorStatusChange(
                                v.visitorId,
                                e.target.value as VisitorStatus
                              )
                            }
                            className="px-2.5 py-1.5 rounded-lg bg-[#040817] border border-[#F2C464]/35 text-xs text-[#F4D38B] outline-none"
                          >
                            <option value="new">New</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="converted">Converted</option>
                          </select>

                          {isDeleting ? (
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleDeleteVisitor(v.visitorId)}
                                className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold cursor-pointer"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-2 py-1.5 rounded-lg border border-white/15 text-xs text-[#F5F2EB] cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(v.visitorId)}
                              aria-label="Delete visitor record"
                              className="p-2 rounded-lg border border-white/15 hover:border-red-400/60 text-[#F5F2EB]/65 hover:text-red-300 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            )}

            {/* Quick Ballia Office & Direct Trade Reference */}
            <div className="pt-4">
              <ContactChannelsBlock compact />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
