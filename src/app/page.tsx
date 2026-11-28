'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import EventCard from '@/components/EventCard';
import RegistrationModal from '@/components/RegistrationModal';
import EventDetailModal from '@/components/EventDetailModal';
import EventFormModal from '@/components/EventFormModal';
import AdminDashboard from '@/components/AdminDashboard';
import MyTicketsModal from '@/components/MyTicketsModal';
import { EventItem, Registration } from '@/lib/types';
import { 
  Search, 
  Sparkles, 
  Calendar, 
  CheckCircle, 
  Shield, 
  Video, 
  Users,
  Tag
} from 'lucide-react';

const CATEGORIES = [
  'All',
  'Technology',
  'Design',
  'Business',
  'Workshop',
  'Networking',
  'AI & Data'
];

export default function HomePage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Navigation & Role State
  const [currentTab, setCurrentTab] = useState<'events' | 'admin' | 'my-tickets'>('events');
  const [isAdmin, setIsAdmin] = useState(false);

  // Filters for Participant View
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [modeFilter, setModeFilter] = useState<'all' | 'in-person' | 'virtual'>('all');

  // Modals
  const [detailModalEvent, setDetailModalEvent] = useState<EventItem | null>(null);
  const [registerModalEvent, setRegisterModalEvent] = useState<EventItem | null>(null);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [eventToEdit, setEventToEdit] = useState<EventItem | null>(null);
  const [isMyTicketsOpen, setIsMyTicketsOpen] = useState(false);

  // Feedback Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isResetting, setIsResetting] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Fetch Events & Registrations
  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      const [eventsRes, regRes] = await Promise.all([
        fetch('/api/events'),
        fetch('/api/registrations')
      ]);

      const eventsData = await eventsRes.json();
      const regData = await regRes.json();

      if (eventsData.success) {
        setEvents(eventsData.events);
      }
      if (regData.success) {
        setRegistrations(regData.registrations);
      }
    } catch (err) {
      console.error('Failed to fetch data:', err);
      showToast('Error connecting to server. Please refresh.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Handle Delete Event
  const handleDeleteEvent = async (eventId: string) => {
    try {
      const res = await fetch(`/api/events/${eventId}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast('Event successfully deleted.');
        fetchData();
      } else {
        throw new Error(data.error || 'Failed to delete event');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Delete failed';
      showToast(msg);
    }
  };

  // Handle Cancel Registration
  const handleCancelRegistration = async (regId: string) => {
    try {
      const res = await fetch(`/api/registrations/${regId}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast('Registration cancelled. Spot returned to event capacity.');
        fetchData();
      } else {
        throw new Error(data.error || 'Failed to cancel registration');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Cancellation failed';
      showToast(msg);
    }
  };

  // Handle Reset to Seed Data
  const handleResetData = async () => {
    if (!confirm('Reset all events and registrations back to initial sample data?')) return;
    try {
      setIsResetting(true);
      const res = await fetch('/api/reset', { method: 'POST' });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast('Data reset to default demo records!');
        fetchData();
      }
    } catch {
      showToast('Failed to reset demo data.');
    } finally {
      setIsResetting(false);
    }
  };

  // Filtered public events (Only published events visible to participants)
  const filteredEvents = events.filter((e) => {
    if (!isAdmin && e.status !== 'published') return false;

    const matchesSearch = 
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.speaker.name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || e.category === selectedCategory;

    const matchesMode = 
      modeFilter === 'all' || 
      (modeFilter === 'virtual' && e.isVirtual) ||
      (modeFilter === 'in-person' && !e.isVirtual);

    return matchesSearch && matchesCategory && matchesMode;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-slate-50 to-gray-100 text-gray-900 flex flex-col font-sans">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-gray-700 animate-in slide-in-from-bottom-5 duration-300">
          <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs sm:text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          if (tab === 'my-tickets') {
            setIsMyTicketsOpen(true);
          } else {
            setCurrentTab(tab);
          }
        }}
        isAdmin={isAdmin}
        setIsAdmin={setIsAdmin}
        onResetData={handleResetData}
        isResetting={isResetting}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {currentTab === 'admin' ? (
          /* ================= ADMIN VIEW ================= */
          <AdminDashboard
            events={events}
            registrations={registrations}
            onRefreshData={fetchData}
            onOpenCreateModal={() => {
              setEventToEdit(null);
              setIsFormModalOpen(true);
            }}
            onOpenEditModal={(evt) => {
              setEventToEdit(evt);
              setIsFormModalOpen(true);
            }}
            onDeleteEvent={handleDeleteEvent}
            onCancelRegistration={handleCancelRegistration}
          />
        ) : (
          /* ================= PARTICIPANT / PUBLIC VIEW ================= */
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Hero Section */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-white p-8 sm:p-12 shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent pointer-events-none" />
              
              <div className="relative z-10 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-indigo-200 mb-4">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>Discover Inspiring Tech & Leadership Events</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                  Seamless Event Discovery & Registration.
                </h1>

                <p className="mt-3 text-sm sm:text-base text-indigo-100 max-w-2xl leading-relaxed">
                  Browse industry conferences, interactive coding workshops, and founder roundtables. Secure your attendee pass in seconds with zero hassle.
                </p>

                {/* Quick stats pill in hero */}
                <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-indigo-200">
                  <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl backdrop-blur-xs">
                    <Calendar className="w-4 h-4 text-indigo-300" />
                    {events.filter(e => e.status === 'published').length} Active Events
                  </span>
                  <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl backdrop-blur-xs">
                    <Users className="w-4 h-4 text-indigo-300" />
                    {registrations.length}+ Confirmed Participants
                  </span>
                  <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl backdrop-blur-xs">
                    <Shield className="w-4 h-4 text-indigo-300" />
                    Verified Organizers
                  </span>
                </div>
              </div>
            </div>

            {/* Search & Filter Toolbar */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200 shadow-xs space-y-4">
              <div className="flex flex-col md:flex-row items-center gap-3">
                {/* Search Input */}
                <div className="relative flex-1 w-full">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    placeholder="Search by event title, speaker, or location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 text-gray-900 bg-gray-50/50"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-3 text-xs text-gray-400 hover:text-gray-600"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Mode Filter Selector */}
                <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-xl border border-gray-200 w-full md:w-auto shrink-0 text-xs">
                  <button
                    onClick={() => setModeFilter('all')}
                    className={`flex-1 md:flex-none px-3 py-1.5 rounded-lg font-semibold transition-all ${
                      modeFilter === 'all' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    All Modes
                  </button>
                  <button
                    onClick={() => setModeFilter('in-person')}
                    className={`flex-1 md:flex-none px-3 py-1.5 rounded-lg font-semibold transition-all ${
                      modeFilter === 'in-person' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    In-Person
                  </button>
                  <button
                    onClick={() => setModeFilter('virtual')}
                    className={`flex-1 md:flex-none px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center justify-center gap-1 ${
                      modeFilter === 'virtual' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    <Video className="w-3.5 h-3.5" />
                    Virtual
                  </button>
                </div>
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs no-scrollbar">
                <Tag className="w-3.5 h-3.5 text-gray-400 shrink-0 hidden sm:block" />
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition-all border ${
                      selectedCategory === cat
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs font-semibold'
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-600 border-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Events Grid Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {selectedCategory === 'All' ? 'Upcoming Events' : `${selectedCategory} Events`}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Showing {filteredEvents.length} available {filteredEvents.length === 1 ? 'event' : 'events'}
                </p>
              </div>

              {/* Admin shortcut button */}
              {!isAdmin && (
                <button
                  onClick={() => {
                    setIsAdmin(true);
                    setCurrentTab('admin');
                  }}
                  className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 hover:underline"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Switch to Admin View</span>
                </button>
              )}
            </div>

            {/* Event Cards Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-12">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="bg-white rounded-2xl h-80 animate-pulse border border-gray-200 p-4 space-y-3">
                    <div className="bg-gray-200 h-40 rounded-xl" />
                    <div className="bg-gray-200 h-4 w-3/4 rounded-md" />
                    <div className="bg-gray-200 h-4 w-1/2 rounded-md" />
                  </div>
                ))}
              </div>
            ) : filteredEvents.length === 0 ? (
              <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center space-y-3">
                <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl mx-auto flex items-center justify-center">
                  <Calendar className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">No events matched your search</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Try adjusting your search keywords, clear category filters, or explore virtual events.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                    setModeFilter('all');
                  }}
                  className="mt-2 px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    isAdmin={isAdmin}
                    onRegister={(evt) => setRegisterModalEvent(evt)}
                    onViewDetails={(evt) => setDetailModalEvent(evt)}
                    onEdit={(evt) => {
                      setEventToEdit(evt);
                      setIsFormModalOpen(true);
                    }}
                    onDelete={handleDeleteEvent}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <span className="font-bold text-indigo-700">EventPulse Portal</span>
            <span>—</span>
            <span>Comprehensive Event Management & Registration System</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMyTicketsOpen(true)}
              className="hover:text-indigo-600 transition-colors font-medium"
            >
              My Registered Passes
            </button>
            <span>•</span>
            <button
              onClick={() => {
                setIsAdmin(!isAdmin);
                setCurrentTab(isAdmin ? 'events' : 'admin');
              }}
              className="hover:text-indigo-600 transition-colors font-medium"
            >
              {isAdmin ? 'Exit Admin Mode' : 'Admin Login'}
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <RegistrationModal
        event={registerModalEvent}
        isOpen={Boolean(registerModalEvent)}
        onClose={() => setRegisterModalEvent(null)}
        onSuccess={() => {
          showToast('Registration confirmed successfully!');
          fetchData();
        }}
      />

      <EventDetailModal
        event={detailModalEvent}
        isOpen={Boolean(detailModalEvent)}
        onClose={() => setDetailModalEvent(null)}
        onRegister={(evt) => setRegisterModalEvent(evt)}
      />

      <EventFormModal
        isOpen={isFormModalOpen}
        onClose={() => {
          setIsFormModalOpen(false);
          setEventToEdit(null);
        }}
        onSaveSuccess={() => {
          showToast(eventToEdit ? 'Event successfully updated!' : 'New event published!');
          fetchData();
        }}
        eventToEdit={eventToEdit}
      />

      <MyTicketsModal
        isOpen={isMyTicketsOpen}
        onClose={() => setIsMyTicketsOpen(false)}
        registrations={registrations}
        onCancelRegistration={(regId) => {
          handleCancelRegistration(regId);
          setIsMyTicketsOpen(false);
        }}
      />
    </div>
  );
}
