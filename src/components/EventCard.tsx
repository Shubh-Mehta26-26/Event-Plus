'use client';

import React from 'react';
import { EventItem } from '@/lib/types';
import { Calendar, Clock, MapPin, Users, Video, Edit3, Trash2, CheckCircle2 } from 'lucide-react';

interface EventCardProps {
  event: EventItem;
  isAdmin?: boolean;
  onRegister: (event: EventItem) => void;
  onViewDetails: (event: EventItem) => void;
  onEdit?: (event: EventItem) => void;
  onDelete?: (eventId: string) => void;
}

export default function EventCard({
  event,
  isAdmin = false,
  onRegister,
  onViewDetails,
  onEdit,
  onDelete
}: EventCardProps) {
  const spotsLeft = Math.max(0, event.capacity - event.registeredCount);
  const isSoldOut = spotsLeft === 0;
  const percentFilled = Math.min(100, Math.round((event.registeredCount / event.capacity) * 100));

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'AI & Data':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Technology':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Design':
        return 'bg-pink-100 text-pink-700 border-pink-200';
      case 'Business':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Workshop':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Networking':
        return 'bg-cyan-100 text-cyan-800 border-cyan-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="group bg-white rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1">
      {/* Banner & Badges */}
      <div className="relative h-48 w-full overflow-hidden bg-gray-100">
        <img
          src={event.bannerUrl || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80'}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 items-center">
          <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border backdrop-blur-md ${getCategoryColor(event.category)}`}>
            {event.category}
          </span>
          {event.isVirtual && (
            <span className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-full bg-indigo-900/80 text-indigo-100 border border-indigo-700/50 backdrop-blur-md">
              <Video className="w-3 h-3 text-indigo-300" />
              Virtual
            </span>
          )}
        </div>

        {/* Status Badge */}
        <div className="absolute top-3 right-3">
          {event.status === 'draft' ? (
            <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-amber-500 text-white shadow-xs">
              Draft
            </span>
          ) : isSoldOut ? (
            <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-rose-600 text-white shadow-xs">
              Sold Out
            </span>
          ) : (
            <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500 text-white shadow-xs">
              Open
            </span>
          )}
        </div>

        {/* Speaker Info Pill */}
        {event.speaker?.name && (
          <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-white text-xs">
            {event.speaker.avatar && (
              <img
                src={event.speaker.avatar}
                alt={event.speaker.name}
                className="w-5 h-5 rounded-full object-cover border border-white/40"
              />
            )}
            <span className="font-medium truncate max-w-[150px]">{event.speaker.name}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Date & Time */}
          <div className="flex items-center gap-4 text-xs font-medium text-indigo-600 mb-2">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-500">
              <Clock className="w-3.5 h-3.5" />
              <span className="truncate max-w-[130px]">{event.time}</span>
            </div>
          </div>

          {/* Title */}
          <h3 
            onClick={() => onViewDetails(event)}
            className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-2 cursor-pointer mb-2"
          >
            {event.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-600 line-clamp-2 mb-4">
            {event.description}
          </p>

          {/* Location */}
          <div className="flex items-start gap-2 text-xs text-gray-500 mb-4">
            <MapPin className="w-3.5 h-3.5 mt-0.5 text-gray-400 shrink-0" />
            <span className="line-clamp-1">{event.location}</span>
          </div>
        </div>

        {/* Capacity Progress Bar */}
        <div className="pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-gray-500 flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-gray-400" />
              <span>{event.registeredCount} / {event.capacity} registered</span>
            </span>
            <span className={`font-semibold ${isSoldOut ? 'text-rose-600' : 'text-emerald-600'}`}>
              {isSoldOut ? 'No spots left' : `${spotsLeft} spots available`}
            </span>
          </div>
          
          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                percentFilled >= 100
                  ? 'bg-rose-500'
                  : percentFilled > 75
                  ? 'bg-amber-500'
                  : 'bg-indigo-600'
              }`}
              style={{ width: `${percentFilled}%` }}
            />
          </div>

          {/* Action Buttons */}
          <div className="mt-4 flex items-center gap-2">
            <button
              onClick={() => onViewDetails(event)}
              className="flex-1 py-2 px-3 text-xs font-semibold text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl transition-colors text-center"
            >
              Details
            </button>

            {isAdmin ? (
              <div className="flex items-center gap-1.5">
                {onEdit && (
                  <button
                    onClick={() => onEdit(event)}
                    title="Edit Event"
                    className="p-2 text-indigo-600 hover:bg-indigo-50 border border-indigo-200 rounded-xl transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                )}
                {onDelete && (
                  <button
                    onClick={() => onDelete(event.id)}
                    title="Delete Event"
                    className="p-2 text-rose-600 hover:bg-rose-50 border border-rose-200 rounded-xl transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ) : (
              <button
                disabled={isSoldOut || event.status !== 'published'}
                onClick={() => onRegister(event)}
                className={`flex-1 py-2 px-3 text-xs font-semibold rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 ${
                  isSoldOut
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : event.status !== 'published'
                    ? 'bg-amber-100 text-amber-700 cursor-not-allowed'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200'
                }`}
              >
                {isSoldOut ? 'Sold Out' : 'Register Now'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
