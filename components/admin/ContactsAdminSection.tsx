'use client';

import { useState, useMemo } from 'react';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';

export interface ContactInquiry {
  id: string;
  fullName: string;
  email: string;
  phoneCountry?: string | null;
  phoneNumber?: string | null;
  company?: string | null;
  role?: string | null;
  services?: string[] | string | null;
  timeline?: string | null;
  budget?: number | null;
  codebase?: string | null;
  description: string;
  source?: string | null;
  requestNda?: boolean;
  message?: string | null;
  status?: string;
  adminNotes?: string | null;
  createdAt: string;
  updatedAt?: string;
}

const STATUS_META: Record<
  string,
  { label: string; badge: string; dot: string; icon: string }
> = {
  new: {
    label: 'New',
    badge: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
    dot: 'bg-emerald-400 animate-pulse',
    icon: 'fas fa-sparkles',
  },
  contacted: {
    label: 'Contacted',
    badge: 'border-sky-500/40 bg-sky-500/15 text-sky-300',
    dot: 'bg-sky-400',
    icon: 'fas fa-envelope-open',
  },
  'in-progress': {
    label: 'In Progress',
    badge: 'border-amber-500/40 bg-amber-500/15 text-amber-300',
    dot: 'bg-amber-400',
    icon: 'fas fa-spinner',
  },
  quoted: {
    label: 'Quoted',
    badge: 'border-purple-500/40 bg-purple-500/15 text-purple-300',
    dot: 'bg-purple-400',
    icon: 'fas fa-file-invoice-dollar',
  },
  closed: {
    label: 'Closed',
    badge: 'border-teal-500/40 bg-teal-500/15 text-teal-300',
    dot: 'bg-teal-400',
    icon: 'fas fa-check-circle',
  },
  spam: {
    label: 'Spam',
    badge: 'border-red-500/40 bg-red-500/15 text-red-300',
    dot: 'bg-red-400',
    icon: 'fas fa-ban',
  },
};

function parseServices(raw: ContactInquiry['services']): string[] {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw.map(String).filter(Boolean);
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.map(String).filter(Boolean);
    } catch {
      return raw.split(',').map((s) => s.trim()).filter(Boolean);
    }
  }
  return [];
}

function isNonItInquiry(c: ContactInquiry): boolean {
  const msg = String(c.message || '');
  if (msg.includes('[Non-IT / Contracting Inquiry')) return true;
  const svcs = parseServices(c.services).join(' ').toLowerCase();
  return /engineering & infrastructure|civil & structural|mechanical & piping|facilities & manpower|telecom infrastructure|mep/.test(
    svcs
  );
}

function formatBudget(value?: number | null): string {
  if (!value) return '—';
  if (value >= 500000) return '$500k+';
  if (value >= 1000) return `$${Math.round(value / 1000)}k`;
  return `$${value.toLocaleString()}`;
}

export function ContactsAdminSection({
  contacts,
  token,
  onRefresh,
  showToast,
}: {
  contacts: ContactInquiry[];
  token: string;
  onRefresh: () => void;
  showToast: (message: string, type?: 'success' | 'error' | 'warning') => void;
}) {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [divisionFilter, setDivisionFilter] = useState<'all' | 'it' | 'non-it'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);

  // Modals
  const [detailContact, setDetailContact] = useState<ContactInquiry | null>(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<ContactInquiry | null>(null);

  const counts = useMemo(() => {
    const map: Record<string, number> = {
      all: contacts.length,
      new: 0,
      contacted: 0,
      'in-progress': 0,
      quoted: 0,
      closed: 0,
      spam: 0,
    };
    for (const c of contacts) {
      const st = (c.status || 'new').toLowerCase();
      map[st] = (map[st] || 0) + 1;
    }
    return map;
  }, [contacts]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return contacts.filter((c) => {
      const st = (c.status || 'new').toLowerCase();
      if (statusFilter !== 'all' && st !== statusFilter) return false;
      const nonIt = isNonItInquiry(c);
      if (divisionFilter === 'non-it' && !nonIt) return false;
      if (divisionFilter === 'it' && nonIt) return false;
      if (q) {
        const hay = `${c.fullName} ${c.email} ${c.phoneNumber || ''} ${c.company || ''} ${parseServices(c.services).join(' ')} ${c.description || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [contacts, statusFilter, divisionFilter, searchQuery]);

  const handleUpdateStatus = async (id: string, status: string) => {
    setBusyId(id);
    try {
      const res = await fetch(`/api/contacts/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || 'Failed to update status');
      showToast(`Status updated to ${STATUS_META[status]?.label || status}`, 'success');
      if (detailContact?.id === id) {
        setDetailContact({ ...detailContact, status });
      }
      onRefresh();
    } catch (err: any) {
      showToast(err?.message || 'Failed to update status', 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveNotes = async () => {
    if (!detailContact) return;
    setSavingNotes(true);
    try {
      const res = await fetch(`/api/contacts/${detailContact.id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ adminNotes: notesDraft }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || 'Failed to save notes');
      showToast('Admin notes saved', 'success');
      setDetailContact({ ...detailContact, adminNotes: notesDraft });
      onRefresh();
    } catch (err: any) {
      showToast(err?.message || 'Failed to save notes', 'error');
    } finally {
      setSavingNotes(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setBusyId(deleteTarget.id);
    try {
      const res = await fetch(`/api/contacts/${deleteTarget.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || 'Failed to delete inquiry');
      showToast('Contact inquiry deleted', 'success');
      if (detailContact?.id === deleteTarget.id) setDetailContact(null);
      setDeleteTarget(null);
      onRefresh();
    } catch (err: any) {
      showToast(err?.message || 'Failed to delete inquiry', 'error');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-3xl font-extrabold tracking-tight uppercase"
          >
            Contact Inquiries Desk
          </h1>
          <p className="mt-1 text-sm text-corematrix-textMuted">
            Manage IT and Non-IT / Contracting project inquiries, status updates, notes, and email replies.
          </p>
        </div>
        <button
          type="button"
          onClick={onRefresh}
          className="inline-flex items-center gap-2 rounded-xl border border-corematrix-border bg-corematrix-card px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-corematrix-green400 hover:bg-corematrix-green900/30 transition cursor-pointer shrink-0"
        >
          <i className="fas fa-sync-alt" />
          Refresh
        </button>
      </div>

      {/* Main Card */}
      <div className="rounded-2xl border border-corematrix-border bg-corematrix-card p-5 sm:p-6 shadow-xl">
        {/* Status Count Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-5">
          {[
            { key: 'all', label: 'All' },
            { key: 'new', label: 'New' },
            { key: 'contacted', label: 'Contacted' },
            { key: 'in-progress', label: 'In Progress' },
            { key: 'quoted', label: 'Quoted' },
            { key: 'closed', label: 'Closed' },
            { key: 'spam', label: 'Spam' },
          ].map((pill) => {
            const active = statusFilter === pill.key;
            return (
              <button
                key={pill.key}
                type="button"
                onClick={() => setStatusFilter(pill.key)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'border-corematrix-green500/60 bg-corematrix-green900/50 text-corematrix-green300'
                    : 'border-corematrix-border bg-corematrix-card2 text-corematrix-textMuted hover:text-white'
                }`}
              >
                {pill.label}
                <span className="rounded-full bg-black/30 px-2 py-0.5 text-[10px] font-mono">
                  {counts[pill.key] || 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Division Switch + Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-5 mb-5 border-b border-corematrix-border">
          <div className="inline-flex items-center rounded-xl border border-corematrix-border bg-corematrix-bg0 p-1 w-fit">
            {([
              { key: 'all', label: 'All Divisions' },
              { key: 'non-it', label: 'Non-IT / Contracting' },
              { key: 'it', label: 'IT / Solutions' },
            ] as const).map((d) => (
              <button
                key={d.key}
                type="button"
                onClick={() => setDivisionFilter(d.key)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  divisionFilter === d.key
                    ? 'bg-corematrix-green700 text-white'
                    : 'text-corematrix-textMuted hover:text-white'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

          <div className="relative flex-1 lg:max-w-sm">
            <i className="fas fa-search absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-corematrix-textMuted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, email, company, scope..."
              className="w-full rounded-xl border border-corematrix-border bg-corematrix-bg0 pl-9 pr-4 py-2 text-xs text-white placeholder-corematrix-textDim focus:border-corematrix-green500 focus:outline-none"
            />
          </div>
        </div>

        {/* Summary Count */}
        <div className="mb-3 flex items-center justify-between text-xs text-corematrix-textMuted">
          <span>
            Showing <strong className="text-white">{filtered.length}</strong> of{' '}
            <strong className="text-white">{contacts.length}</strong> inquiries
          </span>
          {(statusFilter !== 'all' || divisionFilter !== 'all' || searchQuery.trim()) && (
            <button
              type="button"
              onClick={() => {
                setStatusFilter('all');
                setDivisionFilter('all');
                setSearchQuery('');
              }}
              className="text-corematrix-green400 hover:underline font-semibold cursor-pointer"
            >
              Reset filters ×
            </button>
          )}
        </div>

        {/* Tabular Data View */}
        <div className="overflow-x-auto rounded-xl border border-corematrix-border">
          <table className="w-full min-w-[920px] text-left text-xs">
            <thead className="bg-corematrix-bg0/90 text-[10.5px] uppercase tracking-wider text-corematrix-textMuted border-b border-corematrix-border">
              <tr>
                <th className="px-4 py-3 font-bold">Inquirer</th>
                <th className="px-4 py-3 font-bold">Contact Info</th>
                <th className="px-4 py-3 font-bold">Division &amp; Scope</th>
                <th className="px-4 py-3 font-bold">Status</th>
                <th className="px-4 py-3 font-bold">Submitted</th>
                <th className="px-4 py-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-corematrix-border/60">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-14 text-center text-corematrix-textMuted">
                    <i className="fas fa-inbox text-3xl text-corematrix-green400/40 mb-2 block" />
                    {contacts.length === 0
                      ? 'No contact inquiries received yet.'
                      : 'No inquiries match your current filters.'}
                  </td>
                </tr>
              ) : (
                filtered.map((c) => {
                  const stKey = (c.status || 'new').toLowerCase();
                  const meta = STATUS_META[stKey] || STATUS_META.new;
                  const svcs = parseServices(c.services);
                  const nonIt = isNonItInquiry(c);
                  const phoneDisplay = c.phoneNumber
                    ? `${c.phoneCountry ? `${c.phoneCountry} ` : ''}${c.phoneNumber}`
                    : null;

                  return (
                    <tr
                      key={c.id}
                      className="hover:bg-corematrix-card2/60 transition-colors"
                    >
                      {/* Inquirer */}
                      <td className="px-4 py-3.5 align-top">
                        <div className="font-bold text-sm text-white flex items-center gap-2">
                          <span>{c.fullName}</span>
                          {c.requestNda && (
                            <span className="rounded border border-amber-500/40 bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-bold uppercase text-amber-300">
                              NDA
                            </span>
                          )}
                        </div>
                        {c.company && (
                          <div className="text-corematrix-textSecondary mt-0.5">
                            <i className="fas fa-building mr-1 opacity-60" />
                            {c.company}
                          </div>
                        )}
                        {c.role && (
                          <div className="text-[11px] text-corematrix-textMuted mt-0.5">
                            {c.role}
                          </div>
                        )}
                      </td>

                      {/* Contact Info */}
                      <td className="px-4 py-3.5 align-top space-y-1">
                        <div>
                          <a
                            href={`mailto:${c.email}`}
                            className="text-corematrix-green400 hover:underline font-medium"
                          >
                            {c.email}
                          </a>
                        </div>
                        {phoneDisplay && (
                          <div className="text-corematrix-textSecondary font-mono text-[11px]">
                            <a href={`tel:${phoneDisplay.replace(/\s+/g, '')}`} className="hover:text-white">
                              {phoneDisplay}
                            </a>
                          </div>
                        )}
                      </td>

                      {/* Division & Scope */}
                      <td className="px-4 py-3.5 align-top max-w-[260px]">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold mb-1.5 ${
                            nonIt
                              ? 'border-amber-500/35 bg-amber-500/15 text-amber-300'
                              : 'border-cyan-500/35 bg-cyan-500/15 text-cyan-300'
                          }`}
                        >
                          <i className={nonIt ? 'fas fa-hard-hat' : 'fas fa-code'} />
                          {nonIt ? 'Non-IT / Contracting' : 'IT / Solutions'}
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {svcs.slice(0, 2).map((s) => (
                            <span
                              key={s}
                              className="rounded border border-corematrix-border bg-corematrix-bg0 px-1.5 py-0.5 text-[10px] text-corematrix-textSecondary truncate max-w-[200px]"
                            >
                              {s}
                            </span>
                          ))}
                          {svcs.length > 2 && (
                            <span className="text-[10px] text-corematrix-textMuted">
                              +{svcs.length - 2}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Status Selector */}
                      <td className="px-4 py-3.5 align-top">
                        <div className="flex items-center gap-1.5">
                          <span className={`h-2 w-2 rounded-full shrink-0 ${meta.dot}`} />
                          <select
                            disabled={busyId === c.id}
                            value={stKey}
                            onChange={(e) => handleUpdateStatus(c.id, e.target.value)}
                            className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold focus:outline-none cursor-pointer bg-corematrix-bg0 ${meta.badge}`}
                          >
                            {Object.entries(STATUS_META).map(([k, v]) => (
                              <option key={k} value={k} className="bg-[#08150e] text-white">
                                {v.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </td>

                      {/* Submitted Date */}
                      <td className="px-4 py-3.5 align-top whitespace-nowrap text-corematrix-textMuted">
                        <div>
                          {new Date(c.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </div>
                        <div className="text-[10px] opacity-75">
                          {new Date(c.createdAt).toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3.5 align-top">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setDetailContact(c);
                              setNotesDraft(c.adminNotes || '');
                            }}
                            title="View Details & Notes"
                            className="inline-flex h-8 items-center gap-1 rounded-lg border border-corematrix-border bg-corematrix-bg0 px-2.5 text-[11px] font-semibold text-corematrix-textSecondary hover:border-corematrix-green500/50 hover:text-corematrix-green400 transition cursor-pointer"
                          >
                            <i className="fas fa-eye" />
                            <span className="hidden xl:inline">View</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(c)}
                            title="Delete Inquiry"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 transition cursor-pointer"
                          >
                            <i className="fas fa-trash-alt" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* VIEW DETAILS + ADMIN NOTES MODAL */}
      {detailContact && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          style={{ zIndex: 9990 }}
          onClick={() => setDetailContact(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-corematrix-border bg-corematrix-card p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-corematrix-border">
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase mb-2 ${
                    isNonItInquiry(detailContact)
                      ? 'border-amber-500/35 bg-amber-500/15 text-amber-300'
                      : 'border-cyan-500/35 bg-cyan-500/15 text-cyan-300'
                  }`}
                >
                  {isNonItInquiry(detailContact) ? 'Non-IT / Contracting' : 'IT / Solutions'}
                </span>
                <h2 className="font-display text-2xl font-extrabold text-white">
                  {detailContact.fullName}
                </h2>
                <p className="text-xs text-corematrix-textMuted mt-0.5">
                  Submitted {new Date(detailContact.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetailContact(null)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-corematrix-border text-corematrix-textMuted hover:text-white cursor-pointer"
              >
                <i className="fas fa-times" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-corematrix-border bg-corematrix-bg0 p-3">
                <span className="text-corematrix-textMuted uppercase font-bold text-[10px]">Email</span>
                <div className="mt-1 font-semibold text-corematrix-green400 break-all">
                  <a href={`mailto:${detailContact.email}`}>{detailContact.email}</a>
                </div>
              </div>
              <div className="rounded-xl border border-corematrix-border bg-corematrix-bg0 p-3">
                <span className="text-corematrix-textMuted uppercase font-bold text-[10px]">Phone</span>
                <div className="mt-1 font-semibold text-white">
                  {detailContact.phoneNumber
                    ? `${detailContact.phoneCountry ? `${detailContact.phoneCountry} ` : ''}${detailContact.phoneNumber}`
                    : '—'}
                </div>
              </div>
              <div className="rounded-xl border border-corematrix-border bg-corematrix-bg0 p-3">
                <span className="text-corematrix-textMuted uppercase font-bold text-[10px]">Company / Role</span>
                <div className="mt-1 font-semibold text-white">
                  {detailContact.company || '—'}
                  {detailContact.role ? ` · ${detailContact.role}` : ''}
                </div>
              </div>
              <div className="rounded-xl border border-corematrix-border bg-corematrix-bg0 p-3">
                <span className="text-corematrix-textMuted uppercase font-bold text-[10px]">Budget &amp; Timeline</span>
                <div className="mt-1 font-semibold text-white">
                  {formatBudget(detailContact.budget)} · {detailContact.timeline || '—'}
                </div>
              </div>
              {detailContact.codebase && (
                <div className="rounded-xl border border-corematrix-border bg-corematrix-bg0 p-3">
                  <span className="text-corematrix-textMuted uppercase font-bold text-[10px]">Codebase</span>
                  <div className="mt-1 font-semibold text-white">{detailContact.codebase}</div>
                </div>
              )}
              <div className="rounded-xl border border-corematrix-border bg-corematrix-bg0 p-3">
                <span className="text-corematrix-textMuted uppercase font-bold text-[10px]">NDA Requested</span>
                <div className="mt-1 font-semibold text-white">
                  {detailContact.requestNda ? 'Yes (NDA Required)' : 'No'}
                </div>
              </div>
            </div>

            {parseServices(detailContact.services).length > 0 && (
              <div className="mt-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-corematrix-textMuted mb-2">
                  Services / Scope Requested
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {parseServices(detailContact.services).map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-corematrix-green700/40 bg-corematrix-green900/30 px-3 py-1 text-xs font-semibold text-corematrix-green300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-corematrix-textMuted mb-2">
                Project Brief / Message
              </p>
              <div className="rounded-xl border border-corematrix-border bg-corematrix-bg0 p-4 text-sm text-corematrix-textPrimary whitespace-pre-wrap leading-relaxed">
                {detailContact.description}
              </div>
            </div>

            {/* Internal Admin Notes */}
            <div className="mt-5 pt-4 border-t border-corematrix-border">
              <label className="text-[10px] font-bold uppercase tracking-wider text-corematrix-textMuted mb-2 block">
                Internal Admin Notes
              </label>
              <textarea
                rows={3}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                placeholder="Add follow-up notes, quote amount, call summary..."
                className="w-full rounded-xl border border-corematrix-border bg-corematrix-bg0 px-3.5 py-2.5 text-sm text-white placeholder-corematrix-textDim focus:border-corematrix-green500 focus:outline-none"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(detailContact)}
                  className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-bold text-red-400 hover:bg-red-500/20 cursor-pointer"
                >
                  <i className="fas fa-trash-alt" />
                  Delete
                </button>
                <button
                  type="button"
                  disabled={savingNotes}
                  onClick={handleSaveNotes}
                  className="inline-flex items-center gap-2 rounded-xl bg-corematrix-green700 px-5 py-2 text-xs font-bold text-white hover:bg-corematrix-green500 disabled:opacity-60 cursor-pointer"
                >
                  <i className="fas fa-save" />
                  {savingNotes ? 'Saving...' : 'Save Notes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Contact Inquiry"
        message={`Are you sure you want to permanently delete the inquiry from "${deleteTarget?.fullName || ''}"? This cannot be undone.`}
        confirmText="Delete Inquiry"
        cancelText="Cancel"
        isDanger
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
