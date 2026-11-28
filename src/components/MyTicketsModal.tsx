'use client';

import React, { useState } from 'react';
import { Registration } from '@/lib/types';
import { X, Search, Ticket, Calendar, MapPin, Printer, AlertCircle } from 'lucide-react';

interface MyTicketsModalProps {
  isOpen: boolean;
  onClose: () => void;
  registrations: Registration[];
  onCancelRegistration: (regId: string) => void;
}

export default function MyTicketsModal({
  isOpen,
  onClose,
  registrations,
  onCancelRegistration
}: MyTicketsModalProps) {
  const [emailQuery, setEmailQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  if (!isOpen) return null;

  const userTickets = registrations.filter(r => 
    emailQuery.trim() !== '' && r.participantEmail.toLowerCase() === emailQuery.trim().toLowerCase()
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-900 to-indigo-800 p-6 text-white flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <Ticket className="w-5 h-5 text-indigo-300" />
              <h2 className="text-xl font-bold text-white">My Event Tickets & Passes</h2>
            </div>
            <p className="text-xs text-indigo-200 mt-1">
              Look up tickets registered under your email address
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-6 border-b border-gray-100 bg-gray-50/60 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setHasSearched(true);
            }}
            className="flex gap-2"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                placeholder="Enter your registered email (e.g. liam.jackson@example.com)"
                value={emailQuery}
                onChange={(e) => {
                  setEmailQuery(e.target.value);
                  setHasSearched(false);
                }}
                className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 text-gray-900 bg-white"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shrink-0 shadow-sm"
            >
              Find Tickets
            </button>
          </form>

          {/* Quick autofill sample link */}
          <div className="mt-2 flex items-center gap-2 text-[11px] text-gray-500">
            <span>Demo sample:</span>
            <button
              type="button"
              onClick={() => {
                setEmailQuery('liam.jackson@example.com');
                setHasSearched(true);
              }}
              className="text-indigo-600 hover:underline font-medium"
            >
              liam.jackson@example.com
            </button>
          </div>
        </div>

        {/* Results Body */}
        <div className="p-6 overflow-y-auto space-y-4">
          {!hasSearched && userTickets.length === 0 ? (
            <div className="text-center py-8 text-gray-400 text-xs">
              Enter your email address above to view your registration history and tickets.
            </div>
          ) : userTickets.length === 0 ? (
            <div className="text-center py-8 text-gray-500 text-xs flex flex-col items-center gap-2">
              <AlertCircle className="w-6 h-6 text-gray-400" />
              <span>No registrations found for <strong>{emailQuery}</strong>.</span>
            </div>
          ) : (
            userTickets.map((ticket) => (
              <div
                key={ticket.id}
                className="p-5 rounded-2xl border-2 border-dashed border-indigo-200 bg-gradient-to-br from-indigo-50/50 to-white relative shadow-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700 font-bold uppercase">
                      Pass ID: {ticket.id}
                    </span>
                    <h4 className="font-bold text-gray-900 text-base mt-1.5">
                      {ticket.eventTitle}
                    </h4>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    ticket.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}>
                    {ticket.status}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                    <span>{ticket.eventDate}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Ticket className="w-3.5 h-3.5 text-indigo-600" />
                    <span>{ticket.ticketsCount} Ticket(s)</span>
                  </div>
                </div>

                <div className="mt-2 text-xs text-gray-500 flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                  <span className="line-clamp-1">{ticket.eventLocation}</span>
                </div>

                <div className="mt-4 pt-3 border-t border-indigo-100 flex items-center justify-between">
                  <span className="text-[11px] text-gray-400">
                    Booked on {new Date(ticket.registeredAt).toLocaleDateString()}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => window.print()}
                      className="px-2.5 py-1 text-xs font-semibold text-gray-700 bg-white hover:bg-gray-50 border border-gray-200 rounded-lg flex items-center gap-1"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Print
                    </button>
                    {ticket.status === 'confirmed' && (
                      <button
                        onClick={() => {
                          if (confirm('Are you sure you want to cancel this ticket?')) {
                            onCancelRegistration(ticket.id);
                          }
                        }}
                        className="px-2.5 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 border border-rose-200 rounded-lg"
                      >
                        Cancel Ticket
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
