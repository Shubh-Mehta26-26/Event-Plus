'use client';

import React, { useState } from 'react';
import { EventItem, Registration } from '@/lib/types';
import { X, Calendar, Clock, MapPin, Users, CheckCircle2, Ticket, Printer, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface RegistrationModalProps {
  event: EventItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function RegistrationModal({
  event,
  isOpen,
  onClose,
  onSuccess
}: RegistrationModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [ticketCount, setTicketCount] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedReg, setConfirmedReg] = useState<Registration | null>(null);

  if (!isOpen || !event) return null;

  const spotsLeft = Math.max(0, event.capacity - event.registeredCount);
  const maxAllowedTickets = Math.min(4, Math.max(1, spotsLeft));

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId: event.id,
          participantName: name.trim(),
          participantEmail: email.trim(),
          participantPhone: phone.trim(),
          organization: organization.trim(),
          ticketsCount: ticketCount
        })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to complete registration.');
      }

      setConfirmedReg(data.registration);

      // Trigger Confetti Celebration
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // Safe fallback if canvas not available
      }

      onSuccess();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Registration failed';
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetAndClose = () => {
    setName('');
    setEmail('');
    setPhone('');
    setOrganization('');
    setTicketCount(1);
    setErrorMsg('');
    setConfirmedReg(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-indigo-900 to-indigo-700 p-6 text-white shrink-0">
          <button
            onClick={handleResetAndClose}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-xs font-semibold uppercase tracking-wider">
            {confirmedReg ? 'Pass Confirmed' : 'Event Registration'}
          </span>
          <h2 className="text-xl font-bold mt-2 text-white line-clamp-1">
            {event.title}
          </h2>

          <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-indigo-100">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {event.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {event.time}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto">
          {confirmedReg ? (
            /* Digital Ticket Confirmation */
            <div className="space-y-6 text-center animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl mx-auto flex items-center justify-center shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900">You&apos;re Registered!</h3>
                <p className="text-sm text-gray-600 mt-1">
                  A confirmation has been saved. Please keep your ticket pass handy.
                </p>
              </div>

              {/* Digital Pass Card */}
              <div className="p-5 bg-gradient-to-br from-indigo-50/80 via-white to-indigo-50/50 rounded-2xl border-2 border-dashed border-indigo-200 text-left shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-indigo-100 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-indigo-900">
                    <Ticket className="w-4 h-4 text-indigo-600" />
                    <span>EVENT ACCESS PASS</span>
                  </div>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 font-bold rounded-md uppercase">
                    Confirmed
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-gray-400 block font-medium">Attendee</span>
                    <span className="font-bold text-gray-800 text-sm">{confirmedReg.participantName}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block font-medium">Ticket ID</span>
                    <span className="font-mono font-bold text-indigo-700 text-sm">{confirmedReg.id}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block font-medium">Email</span>
                    <span className="font-medium text-gray-700 truncate block">{confirmedReg.participantEmail}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block font-medium">Passes</span>
                    <span className="font-bold text-gray-800">{confirmedReg.ticketsCount} Attendee(s)</span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-indigo-100 flex items-center justify-between text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-indigo-600" />
                    <span className="truncate max-w-[200px]">{event.location}</span>
                  </span>
                  <span className="font-mono font-bold text-gray-400 tracking-widest text-[10px]">
                    ║▌║▌║█│▌
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex-1 py-2.5 px-4 rounded-xl border border-gray-300 hover:bg-gray-50 font-semibold text-gray-700 text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  Print Pass
                </button>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-colors shadow-md shadow-indigo-200"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            /* Registration Form */
            <form onSubmit={handleRegister} className="space-y-4">
              {errorMsg && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2.5 text-rose-700 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Spots Counter Banner */}
              <div className="p-3 bg-indigo-50/70 border border-indigo-100 rounded-xl flex items-center justify-between text-xs">
                <span className="text-indigo-900 font-medium flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-indigo-600" />
                  Capacity remaining:
                </span>
                <span className="font-bold text-indigo-700 bg-white px-2 py-0.5 rounded-lg border border-indigo-100">
                  {spotsLeft} / {event.capacity} seats
                </span>
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Henderson"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all text-gray-900"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex.henderson@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all text-gray-900"
                />
              </div>

              {/* Phone & Organization in 2 columns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    placeholder="Acme Inc. / Stanford"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all text-gray-900"
                  />
                </div>
              </div>

              {/* Ticket Count */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Number of Passes
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4].map((num) => (
                    <button
                      key={num}
                      type="button"
                      disabled={num > spotsLeft}
                      onClick={() => setTicketCount(num)}
                      className={`flex-1 py-2 text-sm font-semibold rounded-xl border transition-all ${
                        ticketCount === num
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                          : num > spotsLeft
                          ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                          : 'bg-white text-gray-700 border-gray-300 hover:border-indigo-300'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              {/* Terms note */}
              <p className="text-[11px] text-gray-500 leading-relaxed pt-1">
                By clicking Confirm Registration, you agree to receive event access notifications and updates for this event.
              </p>

              {/* Submit Buttons */}
              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="flex-1 py-2.5 px-4 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading || spotsLeft <= 0}
                  className="flex-1 py-2.5 px-4 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 rounded-xl transition-all shadow-md shadow-indigo-200 flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Registering...
                    </span>
                  ) : (
                    'Confirm Registration'
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
