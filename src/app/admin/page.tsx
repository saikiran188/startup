'use client';

import React, { useState, useEffect } from 'react';
import { EnquirySubmission, ConsultationSubmission } from '@/lib/types';
import { servicesData } from '@/lib/data/services';
import { projectsData } from '@/lib/data/projects';
import { formatDateTime } from '@/lib/utils';
import {
  ShieldCheck,
  Lock,
  Search,
  Filter,
  Users,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  Calendar,
  MessageSquare,
  TrendingUp,
  Download,
  ExternalLink,
  ChevronRight,
  Eye,
  LogOut,
  RefreshCw,
  Edit,
  FolderGit2
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  // Dashboard state
  const [activeTab, setActiveTab] = useState<'enquiries' | 'consultations' | 'services' | 'projects' | 'analytics'>('enquiries');
  const [enquiries, setEnquiries] = useState<EnquirySubmission[]>([]);
  const [consultations, setConsultations] = useState<ConsultationSubmission[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // Filters
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquirySubmission | null>(null);
  const [editingNotes, setEditingNotes] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState<EnquirySubmission['status']>('New');

  const statusOptions: EnquirySubmission['status'][] = [
    'New',
    'Contacted',
    'Discussion',
    'Proposal Sent',
    'In Progress',
    'Completed',
    'Rejected'
  ];

  // Auto-check session storage
  useEffect(() => {
    const session = sessionStorage.getItem('novanest_admin_auth');
    if (session === 'true') {
      setIsAuthenticated(true);
      fetchData();
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === 'admin2026' || passcode === 'admin') {
      setIsAuthenticated(true);
      sessionStorage.setItem('novanest_admin_auth', 'true');
      setAuthError('');
      fetchData();
    } else {
      setAuthError('Invalid administrator credentials.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('novanest_admin_auth');
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const [enqRes, cnsRes, anaRes] = await Promise.all([
        fetch('/api/enquiries'),
        fetch('/api/consultations'),
        fetch('/api/analytics')
      ]);

      const enqData = await enqRes.json();
      const cnsData = await cnsRes.json();
      const anaData = await anaRes.json();

      if (enqData.success) setEnquiries(enqData.enquiries);
      if (cnsData.success) setConsultations(cnsData.consultations);
      if (anaData.success) setAnalytics(anaData.stats);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateEnquiry = async () => {
    if (!selectedEnquiry) return;
    try {
      const res = await fetch(`/api/enquiries/${selectedEnquiry.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: updatingStatus,
          internalNotes: editingNotes
        })
      });
      const data = await res.json();
      if (data.success) {
        setSelectedEnquiry(data.enquiry);
        // Refresh list
        fetchData();
      }
    } catch (err) {
      console.error('Error updating enquiry:', err);
    }
  };

  const handleUpdateConsultation = async (id: string, status: ConsultationSubmission['status']) => {
    try {
      const res = await fetch(`/api/consultations/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (data.success) {
        fetchData();
      }
    } catch (err) {
      console.error('Error updating consultation:', err);
    }
  };

  const exportEnquiriesCSV = () => {
    const headers = ['RefID', 'Name', 'Company', 'Email', 'Phone', 'Country', 'Service', 'Budget', 'Timeline', 'Status', 'CreatedAt'];
    const rows = enquiries.map((e) => [
      e.referenceId,
      `"${e.fullName}"`,
      `"${e.companyName || ''}"`,
      e.email,
      `"${e.phone}"`,
      e.country,
      `"${e.serviceRequired}"`,
      `"${e.projectBudget}"`,
      `"${e.expectedTimeline}"`,
      e.status,
      e.createdAt
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `DG_Enquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtered enquiries
  const filteredEnquiries = enquiries.filter((e) => {
    const matchesStatus = statusFilter === 'All' || e.status.toLowerCase() === statusFilter.toLowerCase();
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      !query ||
      e.fullName.toLowerCase().includes(query) ||
      e.email.toLowerCase().includes(query) ||
      (e.companyName && e.companyName.toLowerCase().includes(query)) ||
      e.referenceId.toLowerCase().includes(query) ||
      e.serviceRequired.toLowerCase().includes(query);
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: EnquirySubmission['status']) => {
    switch (status) {
      case 'New':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Contacted':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Discussion':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Proposal Sent':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'In Progress':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'Completed':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Rejected':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-3xl bg-white border border-slate-200 p-8 sm:p-10 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-200 text-orange-600 mx-auto flex items-center justify-center">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Owner Admin Access</h1>
            <p className="text-xs text-slate-500">
              Sign in to manage client enquiries, consultations, and lead pipelines.
            </p>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs text-center">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Administrator Passcode
              </label>
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter admin passcode (e.g. admin2026)"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-900 text-sm focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-orange-600/25 transition-all"
            >
              Authenticate &amp; Enter Dashboard
            </button>
          </form>

          <p className="text-[11px] text-center text-slate-500">
            Authorized management team only &bull; Passcode: <code className="text-orange-600 font-mono">admin2026</code>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top bar with Admin Title, Refresh, and Logout */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Company Owner Dashboard
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              DG Lead Management &bull; Enquiry Pipeline &bull; Consultations
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchData}
              disabled={loading}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium border border-slate-200 flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh Data</span>
            </button>

            <button
              onClick={exportEnquiriesCSV}
              className="px-3.5 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-700 text-xs font-medium border border-orange-200 flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>

            <button
              onClick={handleLogout}
              className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-medium border border-rose-200 flex items-center gap-1.5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Analytics Metric Cards */}
        {analytics && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between text-slate-500 text-xs">
                <span>Total Leads</span>
                <Users className="w-4 h-4 text-orange-600" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                {analytics.totalLeads}
              </div>
              <p className="text-[10px] text-slate-500 mt-1">Inbound enquiries</p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between text-slate-500 text-xs">
                <span>New / Uncontacted</span>
                <Clock className="w-4 h-4 text-amber-600" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-amber-600 mt-1">
                {analytics.newLeads}
              </div>
              <p className="text-[10px] text-slate-500 mt-1">Require immediate response</p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between text-slate-500 text-xs">
                <span>In Discussion / Proposal</span>
                <TrendingUp className="w-4 h-4 text-indigo-600" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-indigo-600 mt-1">
                {analytics.inDiscussion}
              </div>
              <p className="text-[10px] text-slate-500 mt-1">Active negotiation pipeline</p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between text-slate-500 text-xs">
                <span>Conversion Rate</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-emerald-600 mt-1">
                {analytics.conversionRate}%
              </div>
              <p className="text-[10px] text-slate-500 mt-1">{analytics.converted} won / in-progress</p>
            </div>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
          <button
            onClick={() => setActiveTab('enquiries')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'enquiries'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            Project Enquiries ({enquiries.length})
          </button>
          <button
            onClick={() => setActiveTab('consultations')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'consultations'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            Consultations ({consultations.length})
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'services'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            Manage Services ({servicesData.length})
          </button>
          <button
            onClick={() => setActiveTab('projects')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'projects'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            Portfolio Projects ({projectsData.length})
          </button>
        </div>

        {/* Tab 1: Enquiries Management */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6">
            {/* Search and Status Filters */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, email, company, ref..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-orange-500"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
                <span className="text-xs text-slate-500 font-medium whitespace-nowrap">Filter:</span>
                {['All', ...statusOptions].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                      statusFilter === status
                        ? 'bg-orange-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Enquiries Table */}
            <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider text-[10px] border-b border-slate-200">
                    <tr>
                      <th className="p-4">Ref ID</th>
                      <th className="p-4">Client</th>
                      <th className="p-4">Service Required</th>
                      <th className="p-4">Budget / Timeline</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Received</th>
                      <th className="p-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {filteredEnquiries.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-slate-500">
                          No project enquiries match the selected filter.
                        </td>
                      </tr>
                    ) : (
                      filteredEnquiries.map((enq) => (
                        <tr
                          key={enq.id}
                          className="hover:bg-slate-50 transition-colors"
                        >
                          <td className="p-4 font-mono font-semibold text-orange-600">
                            {enq.referenceId}
                          </td>
                          <td className="p-4">
                            <div className="font-semibold text-slate-900">{enq.fullName}</div>
                            <div className="text-[11px] text-slate-500">{enq.email}</div>
                            {enq.companyName && (
                              <div className="text-[10px] text-slate-500">{enq.companyName} &bull; {enq.country}</div>
                            )}
                          </td>
                          <td className="p-4 text-slate-800 font-medium">
                            {enq.serviceRequired}
                          </td>
                          <td className="p-4">
                            <div className="text-slate-900 font-medium">{enq.projectBudget}</div>
                            <div className="text-[11px] text-slate-500">{enq.expectedTimeline}</div>
                          </td>
                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border ${getStatusBadge(enq.status)}`}>
                              {enq.status}
                            </span>
                          </td>
                          <td className="p-4 text-[11px] text-slate-500">
                            {formatDateTime(enq.createdAt)}
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => {
                                setSelectedEnquiry(enq);
                                setUpdatingStatus(enq.status);
                                setEditingNotes(enq.internalNotes || '');
                              }}
                              className="px-3 py-1.5 rounded-lg bg-orange-50 hover:bg-orange-600 text-orange-700 hover:text-white border border-orange-200 transition-colors text-xs font-semibold"
                            >
                              Manage Lead
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Consultations Management */}
        {activeTab === 'consultations' && (
          <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider text-[10px] border-b border-slate-200">
                  <tr>
                    <th className="p-4">Booking Ref</th>
                    <th className="p-4">Client</th>
                    <th className="p-4">Scheduled Date &amp; Time</th>
                    <th className="p-4">Service Area</th>
                    <th className="p-4">Topic</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Update</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {consultations.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-slate-500">
                        No consultations scheduled yet.
                      </td>
                    </tr>
                  ) : (
                    consultations.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50">
                        <td className="p-4 font-mono font-semibold text-indigo-600">
                          {c.referenceId}
                        </td>
                        <td className="p-4">
                          <div className="font-semibold text-slate-900">{c.fullName}</div>
                          <div className="text-[11px] text-slate-500">{c.email}</div>
                          {c.phone && <div className="text-[10px] text-slate-500">{c.phone}</div>}
                        </td>
                        <td className="p-4">
                          <div className="font-semibold text-slate-900">{c.preferredDate}</div>
                          <div className="text-[11px] text-orange-600">{c.preferredTime}</div>
                        </td>
                        <td className="p-4 text-slate-800">
                          {c.serviceInterested}
                        </td>
                        <td className="p-4 text-[11px] text-slate-600 max-w-xs">
                          {c.discussionTopic}
                        </td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            {c.status}
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-1">
                          <button
                            onClick={() => handleUpdateConsultation(c.id, 'Confirmed')}
                            className="px-2 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-600 hover:text-white text-[11px]"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => handleUpdateConsultation(c.id, 'Completed')}
                            className="px-2 py-1 rounded bg-orange-50 text-orange-700 border border-orange-200 hover:bg-orange-600 hover:text-white text-[11px]"
                          >
                            Complete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Services Overview */}
        {activeTab === 'services' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesData.map((s) => (
              <div key={s.id} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-orange-600">{s.slug}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600">{s.category}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{s.title}</h3>
                <p className="text-xs text-slate-600 line-clamp-2">{s.shortDescription}</p>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{s.keyOfferings.length} Key Offerings</span>
                  <a href={`/services/${s.slug}`} target="_blank" className="text-orange-600 hover:underline flex items-center gap-1">
                    Live Page <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Projects Overview */}
        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsData.map((p) => (
              <div key={p.id} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-orange-50 text-orange-700 border border-orange-200">{p.categoryLabel}</span>
                  <span className="text-[10px] text-slate-500">{p.clientIndustry}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 line-clamp-1">{p.title}</h3>
                <p className="text-xs text-slate-600 line-clamp-2">{p.overview}</p>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-emerald-600 font-medium">&bull; {p.status}</span>
                  <a href={`/projects#${p.slug}`} target="_blank" className="text-orange-600 hover:underline flex items-center gap-1">
                    Preview <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Modal: View & Update Lead Details */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl rounded-3xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div>
                <span className="text-[11px] font-mono text-orange-600 font-bold block">
                  {selectedEnquiry.referenceId}
                </span>
                <h3 className="text-xl font-bold text-slate-900">
                  Lead Details &bull; {selectedEnquiry.fullName}
                </h3>
              </div>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 hover:text-slate-900 text-xs"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block mb-1">Company / Organization</span>
                <p className="font-semibold text-slate-900">{selectedEnquiry.companyName || 'Not specified'}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block mb-1">Country / Region</span>
                <p className="font-semibold text-slate-900">{selectedEnquiry.country}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block mb-1">Email Address</span>
                <a href={`mailto:${selectedEnquiry.email}`} className="font-semibold text-orange-600 underline">
                  {selectedEnquiry.email}
                </a>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block mb-1">Phone / WhatsApp</span>
                <a
                  href={`https://wa.me/${selectedEnquiry.phone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-emerald-600 underline"
                >
                  {selectedEnquiry.phone}
                </a>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-slate-500">Service: <strong className="text-slate-900">{selectedEnquiry.serviceRequired}</strong></span>
                <span className="text-slate-500">Budget: <strong className="text-orange-700">{selectedEnquiry.projectBudget}</strong></span>
                <span className="text-slate-500">Timeline: <strong className="text-slate-900">{selectedEnquiry.expectedTimeline}</strong></span>
              </div>
              <div className="pt-2 border-t border-slate-200">
                <span className="text-slate-500 block mb-1">Project Description &amp; Requirements:</span>
                <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {selectedEnquiry.projectDescription}
                </p>
              </div>
              {selectedEnquiry.attachmentLink && (
                <div className="pt-2">
                  <span className="text-slate-500 block mb-1">Provided Reference / Document Link:</span>
                  <a
                    href={selectedEnquiry.attachmentLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-orange-600 underline font-mono break-all flex items-center gap-1"
                  >
                    {selectedEnquiry.attachmentLink} <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>

            {/* Status Update & Internal Notes Form */}
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Update Enquiry Status
                  </label>
                  <select
                    value={updatingStatus}
                    onChange={(e) => setUpdatingStatus(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none"
                  >
                    {statusOptions.map((s) => (
                      <option key={s} value={s} className="bg-white text-slate-900">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Quick Action
                  </label>
                  <a
                    href={`https://wa.me/${selectedEnquiry.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                      `Hello ${selectedEnquiry.fullName}! This is DG (Digital Growth) following up on your project inquiry ${selectedEnquiry.referenceId}.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    Message on WhatsApp
                  </a>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Internal Team Notes / Discussion Log
                </label>
                <textarea
                  rows={3}
                  value={editingNotes}
                  onChange={(e) => setEditingNotes(e.target.value)}
                  placeholder="Record call summaries, proposed milestones, or follow-up dates..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none placeholder-slate-400"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setSelectedEnquiry(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateEnquiry}
                  className="px-6 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-semibold shadow-lg shadow-orange-600/25 transition-colors"
                >
                  Save Lead Updates
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
