'use client';

import React, { useState } from 'react';
import { EventItem, Registration } from '@/lib/types';
import { 
  Calendar, 
  Users, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Download, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  AlertTriangle,
  Layers,
  TrendingUp,
  Filter
} from 'lucide-react';

interface AdminDashboardProps {
  events: EventItem[];
  registrations: Registration[];
  onRefreshData: () => void;
  onOpenCreateModal: () => void;
  onOpenEditModal: (event: EventItem) => void;
  onDeleteEvent: (eventId: string) => void;
  onCancelRegistration: (regId: string) => void;
}

export default function AdminDashboard({
  events,
  registrations,
  onRefreshData,
  onOpenCreateModal,
  onOpenEditModal,
  onDeleteEvent,
  onCancelRegistration
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'events' | 'registrations'>('events');
  const [eventSearch, setEventSearch] = useState('');
  const [regSearch, setRegSearch] = useState('');
  const [selectedEventFilter, setSelectedEventFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Delete confirmation state
  const [eventToDelete, setEventToDelete] = useState<EventItem | null>(null);

  // Metrics
  const totalEvents = events.length;
  const publishedEvents = events.filter(e => e.status === 'published').length;
  const totalRegistrations = registrations.filter(r => r.status === 'confirmed').length;
  const totalCapacity = events.reduce((acc, curr) => acc + curr.capacity, 0);
  const totalSeatsTaken = events.reduce((acc, curr) => acc + curr.registeredCount, 0);
  const avgUtilization = totalCapacity > 0 ? Math.round((totalSeatsTaken / totalCapacity) * 100) : 0;

  // Filtered Events
  const filteredEvents = events.filter(e => {
    const matchesSearch = e.title.toLowerCase().includes(eventSearch.toLowerCase()) ||
      e.location.toLowerCase().includes(eventSearch.toLowerCase()) ||
      e.category.toLowerCase().includes(eventSearch.toLowerCase());
    const matchesStatus = statusFilter === 'all' || e.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Filtered Registrations
  const filteredRegistrations = registrations.filter(r => {
    const matchesEvent = selectedEventFilter === 'all' || r.eventId === selectedEventFilter;
    const matchesSearch = r.participantName.toLowerCase().includes(regSearch.toLowerCase()) ||
      r.participantEmail.toLowerCase().includes(regSearch.toLowerCase()) ||
      r.eventTitle.toLowerCase().includes(regSearch.toLowerCase());
    return matchesEvent && matchesSearch;
  });

  // Export registrations as CSV
  const handleExportCSV = () => {
    const headers = ['Registration ID', 'Event Title', 'Participant Name', 'Email', 'Phone', 'Organization', 'Tickets', 'Date', 'Status'];
    const rows = filteredRegistrations.map(r => [
      `"${r.id}"`,
      `"${r.eventTitle.replace(/"/g, '""')}"`,
      `"${r.participantName.replace(/"/g, '""')}"`,
      `"${r.participantEmail}"`,
      `"${r.participantPhone}"`,
      `"${(r.organization || '').replace(/"/g, '""')}"`,
      r.ticketsCount,
      `"${new Date(r.registeredAt).toLocaleString()}"`,
      `"${r.status}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `event_registrations_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Banner & Quick Action */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-gradient-to-r from-gray-900 via-indigo-950 to-indigo-900 rounded-3xl text-white shadow-xl">
        <div>
          <span className="px-3 py-1 rounded-full bg-indigo-500/30 text-indigo-200 text-xs font-semibold tracking-wider uppercase border border-indigo-500/30">
            Administrative Control Panel
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-2 tracking-tight text-white">
            Event Management Dashboard
          </h1>
          <p className="text-indigo-200 text-sm mt-1 max-w-xl">
            Create, update and manage event schedules, monitor registrations, and supervise attendee capacity in real time.
          </p>
        </div>

        <button
          onClick={onOpenCreateModal}
          className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02] shrink-0"
        >
          <Plus className="w-5 h-5" />
          <span>Create New Event</span>
        </button>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-white rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Events</span>
            <div className="text-2xl font-black text-gray-900 mt-1">{totalEvents}</div>
            <span className="text-xs text-emerald-600 font-semibold">{publishedEvents} active / published</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Registrations</span>
            <div className="text-2xl font-black text-gray-900 mt-1">{totalRegistrations}</div>
            <span className="text-xs text-indigo-600 font-semibold">{totalSeatsTaken} total tickets reserved</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Capacity</span>
            <div className="text-2xl font-black text-gray-900 mt-1">{totalCapacity}</div>
            <span className="text-xs text-gray-500">across all listed events</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <Layers className="w-6 h-6" />
          </div>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Capacity Fill Rate</span>
            <div className="text-2xl font-black text-gray-900 mt-1">{avgUtilization}%</div>
            <span className="text-xs text-amber-600 font-semibold">Average attendance demand</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Content Tabs */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-xs overflow-hidden">
        {/* Navigation Tabs Header */}
        <div className="flex border-b border-gray-200 px-6 pt-4 gap-4">
          <button
            onClick={() => setActiveTab('events')}
            className={`pb-4 px-2 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'events'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Events Inventory ({events.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('registrations')}
            className={`pb-4 px-2 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'registrations'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Participant Registrations ({registrations.length})</span>
          </button>
        </div>

        {/* TAB 1: Events Inventory */}
        {activeTab === 'events' && (
          <div className="p-6 space-y-4">
            {/* Search & Filters */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="Search events by title, venue..."
                  value={eventSearch}
                  onChange={(e) => setEventSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 text-gray-900"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white text-gray-700"
                >
                  <option value="all">All Statuses</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>

                <button
                  onClick={onOpenCreateModal}
                  className="px-3 py-2 text-xs font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 flex items-center gap-1.5 shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Event</span>
                </button>
              </div>
            </div>

            {/* Events Table */}
            <div className="overflow-x-auto rounded-2xl border border-gray-200">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-gray-50/80 border-b border-gray-200 text-gray-600 font-bold uppercase tracking-wider">
                    <th className="py-3.5 px-4">Event Details</th>
                    <th className="py-3.5 px-4">Date & Time</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4">Capacity & Registrations</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredEvents.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-8 text-gray-400">
                        No events found matching your filter criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredEvents.map((evt) => {
                      const fillPercent = Math.min(100, Math.round((evt.registeredCount / evt.capacity) * 100));
                      return (
                        <tr key={evt.id} className="hover:bg-gray-50/70 transition-colors">
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={evt.bannerUrl}
                                alt={evt.title}
                                className="w-12 h-10 rounded-lg object-cover border border-gray-200 shrink-0"
                              />
                              <div>
                                <span className="font-bold text-gray-900 block line-clamp-1">{evt.title}</span>
                                <span className="text-[11px] text-gray-500 line-clamp-1">{evt.location}</span>
                              </div>
                            </div>
                          </td>

                          <td className="py-3.5 px-4">
                            <div className="text-gray-900 font-semibold">{evt.date}</div>
                            <div className="text-[11px] text-gray-500">{evt.time}</div>
                          </td>

                          <td className="py-3.5 px-4">
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
                              {evt.category}
                            </span>
                          </td>

                          <td className="py-3.5 px-4">
                            <div className="w-36">
                              <div className="flex justify-between text-[11px] mb-1 font-medium">
                                <span className="text-gray-700">{evt.registeredCount} / {evt.capacity}</span>
                                <span className="text-indigo-600 font-bold">{fillPercent}%</span>
                              </div>
                              <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${
                                    fillPercent >= 100 ? 'bg-rose-500' : fillPercent > 75 ? 'bg-amber-500' : 'bg-indigo-600'
                                  }`}
                                  style={{ width: `${fillPercent}%` }}
                                />
                              </div>
                            </div>
                          </td>

                          <td className="py-3.5 px-4">
                            <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                              evt.status === 'published'
                                ? 'bg-emerald-100 text-emerald-800'
                                : evt.status === 'draft'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {evt.status}
                            </span>
                          </td>

                          <td className="py-3.5 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => {
                                  setSelectedEventFilter(evt.id);
                                  setActiveTab('registrations');
                                }}
                                title="View Attendees"
                                className="p-1.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                              >
                                <Users className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => onOpenEditModal(evt)}
                                title="Edit Event"
                                className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => setEventToDelete(evt)}
                                title="Delete Event"
                                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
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
        )}

        {/* TAB 2: Registrations Management */}
        {activeTab === 'registrations' && (
          <div className="p-6 space-y-4">
            {/* Filter Row */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    placeholder="Search attendee by name, email..."
                    value={regSearch}
                    onChange={(e) => setRegSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 text-gray-900"
                  />
                </div>

                <select
                  value={selectedEventFilter}
                  onChange={(e) => setSelectedEventFilter(e.target.value)}
                  className="px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white text-gray-700 max-w-xs truncate"
                >
                  <option value="all">All Events</option>
                  {events.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.title}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleExportCSV}
                className="w-full sm:w-auto px-4 py-2 text-xs font-semibold rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 flex items-center justify-center gap-2 shadow-xs transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-indigo-600" />
                <span>Export CSV ({filteredRegistrations.length})</span>
              </button>
            </div>

            {/* Registrations Table */}
            <div className="overflow-x-auto rounded-2xl border border-gray-200">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-gray-50/80 border-b border-gray-200 text-gray-600 font-bold uppercase tracking-wider">
                    <th className="py-3.5 px-4">Ticket ID</th>
                    <th className="py-3.5 px-4">Participant Details</th>
                    <th className="py-3.5 px-4">Event Name</th>
                    <th className="py-3.5 px-4">Passes</th>
                    <th className="py-3.5 px-4">Registration Date</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Revoke / Cancel</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredRegistrations.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-8 text-gray-400">
                        No registrations found.
                      </td>
                    </tr>
                  ) : (
                    filteredRegistrations.map((reg) => (
                      <tr key={reg.id} className="hover:bg-gray-50/70 transition-colors">
                        <td className="py-3.5 px-4 font-mono font-bold text-indigo-700">
                          {reg.id}
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="font-bold text-gray-900">{reg.participantName}</div>
                          <div className="text-[11px] text-gray-500">{reg.participantEmail}</div>
                          {reg.organization && (
                            <div className="text-[10px] text-gray-400">{reg.organization}</div>
                          )}
                        </td>

                        <td className="py-3.5 px-4 font-medium text-gray-800 max-w-[200px] truncate">
                          {reg.eventTitle}
                        </td>

                        <td className="py-3.5 px-4 font-bold text-gray-900">
                          {reg.ticketsCount} ticket{reg.ticketsCount > 1 ? 's' : ''}
                        </td>

                        <td className="py-3.5 px-4 text-gray-600">
                          {new Date(reg.registeredAt).toLocaleDateString()}
                        </td>

                        <td className="py-3.5 px-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            reg.status === 'confirmed'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}>
                            {reg.status}
                          </span>
                        </td>

                        <td className="py-3.5 px-4 text-right">
                          {reg.status === 'confirmed' ? (
                            <button
                              onClick={() => {
                                if (confirm(`Cancel registration for ${reg.participantName}? This will return ${reg.ticketsCount} seat(s) to the event capacity.`)) {
                                  onCancelRegistration(reg.id);
                                }
                              }}
                              className="px-2.5 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-50 border border-rose-200 rounded-lg transition-colors"
                            >
                              Cancel Pass
                            </button>
                          ) : (
                            <span className="text-gray-400 text-[11px] italic">Cancelled</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {eventToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-gray-100 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div className="text-center">
              <h3 className="text-lg font-bold text-gray-900">Confirm Event Deletion</h3>
              <p className="text-xs text-gray-600 mt-1">
                Are you sure you want to permanently delete <strong className="text-gray-900">{eventToDelete.title}</strong>? All registered participant records for this event will also be removed.
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEventToDelete(null)}
                className="flex-1 py-2.5 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteEvent(eventToDelete.id);
                  setEventToDelete(null);
                }}
                className="flex-1 py-2.5 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl transition-colors shadow-md shadow-rose-200"
              >
                Delete Event
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
