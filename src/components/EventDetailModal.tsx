'use client';

import React from 'react';
import { EventItem } from '@/lib/types';
import { X, Calendar, Clock, MapPin, Users, Video, ExternalLink, ShieldCheck } from 'lucide-react';

interface EventDetailModalProps {
  event: EventItem | null;
  isOpen: boolean;
  onClose: () => void;
  onRegister: (event: EventItem) => void;
}

export default function EventDetailModal({
  event,
  isOpen,
  onClose,
  onRegister
}: EventDetailModalProps) {
  if (!isOpen || !event) return null;

  const spotsLeft = Math.max(0, event.capacity - event.registeredCount);
  const isSoldOut = spotsLeft === 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Banner with close button */}
        <div className="relative h-64 w-full bg-gray-900 shrink-0">
          <img
            src={event.bannerUrl}
            alt={event.title}
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/75 text-white rounded-full backdrop-blur-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-600 text-white">
                {event.category}
              </span>
              {event.isVirtual && (
                <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md text-white border border-white/20">
                  <Video className="w-3.5 h-3.5" /> Virtual Event
                </span>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              {event.title}
            </h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Quick info row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100 text-xs">
            <div className="flex items-center gap-2.5 text-gray-700">
              <Calendar className="w-4 h-4 text-indigo-600 shrink-0" />
              <div>
                <span className="block text-gray-400 font-medium">Date</span>
                <span className="font-bold text-gray-900">{event.date}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-gray-700">
              <Clock className="w-4 h-4 text-indigo-600 shrink-0" />
              <div>
                <span className="block text-gray-400 font-medium">Time</span>
                <span className="font-bold text-gray-900">{event.time}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-gray-700">
              <Users className="w-4 h-4 text-indigo-600 shrink-0" />
              <div>
                <span className="block text-gray-400 font-medium">Availability</span>
                <span className={`font-bold ${isSoldOut ? 'text-rose-600' : 'text-emerald-600'}`}>
                  {isSoldOut ? 'Sold Out' : `${spotsLeft} seats available`}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">About This Event</h4>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
              {event.description}
            </p>
          </div>

          {/* Location & Virtual Info */}
          <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100/70 space-y-2">
            <div className="flex items-start gap-2.5 text-sm">
              <MapPin className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-gray-900">Venue Location:</span>
                <p className="text-gray-600 text-xs mt-0.5">{event.location}</p>
              </div>
            </div>

            {event.isVirtual && event.virtualLink && (
              <div className="flex items-start gap-2.5 text-sm pt-2 border-t border-indigo-100">
                <Video className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-gray-900">Online Stream Link:</span>
                  <a
                    href={event.virtualLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-indigo-600 hover:text-indigo-800 text-xs font-medium mt-0.5 underline"
                  >
                    <span>{event.virtualLink}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Speaker Showcase */}
          {event.speaker && (
            <div>
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Keynote Speaker</h4>
              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-gray-50 border border-gray-100">
                {event.speaker.avatar ? (
                  <img
                    src={event.speaker.avatar}
                    alt={event.speaker.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-indigo-200"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-lg">
                    {event.speaker.name.charAt(0)}
                  </div>
                )}
                <div>
                  <h5 className="font-bold text-gray-900 text-sm">{event.speaker.name}</h5>
                  <p className="text-xs text-gray-500">{event.speaker.role}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-3 shrink-0">
          <div className="text-xs">
            <span className="text-gray-500">Registration Status: </span>
            <span className="font-bold text-gray-900">
              {event.status === 'published' ? 'Active' : 'Unpublished'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="py-2.5 px-4 text-xs font-semibold text-gray-700 bg-white hover:bg-gray-100 border border-gray-200 rounded-xl transition-colors"
            >
              Close
            </button>
            <button
              disabled={isSoldOut || event.status !== 'published'}
              onClick={() => {
                onClose();
                onRegister(event);
              }}
              className="py-2.5 px-5 text-xs font-bold rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:text-gray-500 transition-all shadow-md shadow-indigo-200"
            >
              {isSoldOut ? 'Sold Out' : 'Register Now'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
