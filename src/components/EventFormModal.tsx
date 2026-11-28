'use client';

import React, { useState, useEffect } from 'react';
import { EventItem, EventCategory, EventStatus } from '@/lib/types';
import { X, Calendar, Clock, MapPin, Users, Image as ImageIcon, Sparkles, Check, Video } from 'lucide-react';

interface EventFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveSuccess: () => void;
  eventToEdit?: EventItem | null;
}

const CATEGORIES: EventCategory[] = [
  'Technology',
  'Design',
  'Business',
  'Workshop',
  'Networking',
  'AI & Data'
];

const PRESET_BANNERS = [
  { label: 'AI Tech', url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Coding Workshop', url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Design UX', url: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Conference Hall', url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Security & Cloud', url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80' },
  { label: 'FinTech Pitch', url: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80' }
];

export default function EventFormModal({
  isOpen,
  onClose,
  onSaveSuccess,
  eventToEdit
}: EventFormModalProps) {
  const isEditing = Boolean(eventToEdit);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<EventCategory>('Technology');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [isVirtual, setIsVirtual] = useState(false);
  const [virtualLink, setVirtualLink] = useState('');
  const [capacity, setCapacity] = useState(100);
  const [bannerUrl, setBannerUrl] = useState(PRESET_BANNERS[0].url);
  const [speakerName, setSpeakerName] = useState('');
  const [speakerRole, setSpeakerRole] = useState('');
  const [speakerAvatar, setSpeakerAvatar] = useState('');
  const [status, setStatus] = useState<EventStatus>('published');

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (eventToEdit) {
      setTitle(eventToEdit.title);
      setDescription(eventToEdit.description);
      setCategory(eventToEdit.category);
      setDate(eventToEdit.date);
      setTime(eventToEdit.time);
      setLocation(eventToEdit.location);
      setIsVirtual(eventToEdit.isVirtual);
      setVirtualLink(eventToEdit.virtualLink || '');
      setCapacity(eventToEdit.capacity);
      setBannerUrl(eventToEdit.bannerUrl || PRESET_BANNERS[0].url);
      setSpeakerName(eventToEdit.speaker?.name || '');
      setSpeakerRole(eventToEdit.speaker?.role || '');
      setSpeakerAvatar(eventToEdit.speaker?.avatar || '');
      setStatus(eventToEdit.status);
    } else {
      // Default clean values
      setTitle('');
      setDescription('');
      setCategory('Technology');
      setDate(new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0]);
      setTime('10:00 AM - 02:00 PM');
      setLocation('Main Conference Hall, San Francisco, CA');
      setIsVirtual(false);
      setVirtualLink('');
      setCapacity(100);
      setBannerUrl(PRESET_BANNERS[0].url);
      setSpeakerName('');
      setSpeakerRole('');
      setSpeakerAvatar('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80');
      setStatus('published');
    }
    setErrorMsg('');
  }, [eventToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!title.trim() || !date || !time.trim() || !location.trim() || !capacity) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    setIsLoading(true);

    try {
      const payload = {
        title: title.trim(),
        description: description.trim(),
        category,
        date,
        time: time.trim(),
        location: location.trim(),
        isVirtual,
        virtualLink: virtualLink.trim(),
        capacity: Number(capacity),
        bannerUrl: bannerUrl.trim(),
        speakerName: speakerName.trim() || 'Featured Speaker',
        speakerRole: speakerRole.trim() || 'Industry Expert',
        speakerAvatar: speakerAvatar.trim(),
        status
      };

      const url = isEditing && eventToEdit ? `/api/events/${eventToEdit.id}` : '/api/events';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to save event');
      }

      onSaveSuccess();
      onClose();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error saving event';
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-900 to-indigo-950 p-6 text-white flex items-center justify-between shrink-0">
          <div>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/30 text-indigo-200 uppercase tracking-wider">
              {isEditing ? 'Administrator Action' : 'New Event Creation'}
            </span>
            <h2 className="text-xl font-bold mt-1 text-white">
              {isEditing ? `Edit: ${eventToEdit?.title}` : 'Create New Event'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs">
              {errorMsg}
            </div>
          )}

          {/* Title & Category */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Event Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. NextGen Web & AI Conference"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all text-gray-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as EventCategory)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all text-gray-900 bg-white"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Event Description & Agenda
            </label>
            <textarea
              rows={3}
              placeholder="Outline what participants will learn, key takeaways, and schedule..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all text-gray-900"
            />
          </div>

          {/* Date, Time & Max Capacity */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Date <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all text-gray-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Time Window <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 10:00 AM - 04:00 PM"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all text-gray-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Max Capacity (Attendees) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                required
                min={1}
                max={5000}
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all text-gray-900"
              />
            </div>
          </div>

          {/* Location & Virtual toggle */}
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-gray-800 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-indigo-600" />
                Physical Venue / Address <span className="text-rose-500">*</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-indigo-700">
                <input
                  type="checkbox"
                  checked={isVirtual}
                  onChange={(e) => setIsVirtual(e.target.checked)}
                  className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                />
                <span>Includes Virtual Live Stream</span>
              </label>
            </div>

            <input
              type="text"
              required
              placeholder="e.g. Innovation Hall, 100 Tech Blvd, New York, NY"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-300 bg-white text-gray-900"
            />

            {isVirtual && (
              <div className="pt-2">
                <label className="block text-xs font-medium text-gray-600 mb-1 flex items-center gap-1">
                  <Video className="w-3.5 h-3.5 text-indigo-600" />
                  Live Stream / Webinar Link
                </label>
                <input
                  type="url"
                  placeholder="https://meet.google.com/xyz or https://zoom.us/j/..."
                  value={virtualLink}
                  onChange={(e) => setVirtualLink(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-300 bg-white text-gray-900"
                />
              </div>
            )}
          </div>

          {/* Banner Preset Selector */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-indigo-600" />
                Banner Image Preset
              </label>
              <span className="text-[11px] text-gray-400">Click to select high-res theme</span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-2">
              {PRESET_BANNERS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setBannerUrl(preset.url)}
                  className={`relative rounded-xl overflow-hidden h-16 border-2 transition-all ${
                    bannerUrl === preset.url ? 'border-indigo-600 ring-2 ring-indigo-200' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                  <span className="absolute inset-0 bg-black/40 flex items-center justify-center text-[10px] text-white font-medium text-center px-1">
                    {preset.label}
                  </span>
                  {bannerUrl === preset.url && (
                    <div className="absolute top-1 right-1 w-4 h-4 bg-indigo-600 text-white rounded-full flex items-center justify-center">
                      <Check className="w-2.5 h-2.5" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            <input
              type="url"
              placeholder="Custom image URL (optional)"
              value={bannerUrl}
              onChange={(e) => setBannerUrl(e.target.value)}
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-gray-300 text-gray-900"
            />
          </div>

          {/* Speaker Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-200/80">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Keynote Speaker / Host Name
              </label>
              <input
                type="text"
                placeholder="Dr. Jane Doe"
                value={speakerName}
                onChange={(e) => setSpeakerName(e.target.value)}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-300 bg-white text-gray-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Speaker Role / Title
              </label>
              <input
                type="text"
                placeholder="Lead AI Scientist, TechCorp"
                value={speakerRole}
                onChange={(e) => setSpeakerRole(e.target.value)}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-300 bg-white text-gray-900"
              />
            </div>
          </div>

          {/* Status */}
          <div className="flex items-center justify-between p-3 rounded-xl border border-gray-200 bg-gray-50">
            <div>
              <span className="text-xs font-semibold text-gray-900 block">Event Publishing Status</span>
              <span className="text-[11px] text-gray-500">
                {status === 'published' ? 'Active and visible to participants for registration.' : 'Hidden as draft.'}
              </span>
            </div>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as EventStatus)}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-gray-300 bg-white text-gray-900"
            >
              <option value="published">Published (Live)</option>
              <option value="draft">Draft (Hidden)</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {/* Footer Actions */}
          <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 rounded-xl transition-all shadow-md shadow-indigo-200 flex items-center gap-2"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Saving...
                </span>
              ) : isEditing ? (
                'Update Event'
              ) : (
                'Create Event'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
