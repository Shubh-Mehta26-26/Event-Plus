'use client';

import React from 'react';
import { Calendar, Shield, UserCheck, Sparkles, RefreshCw, Ticket } from 'lucide-react';

interface NavbarProps {
  currentTab: 'events' | 'admin' | 'my-tickets';
  setCurrentTab: (tab: 'events' | 'admin' | 'my-tickets') => void;
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
  onResetData: () => void;
  isResetting?: boolean;
}

export default function Navbar({
  currentTab,
  setCurrentTab,
  isAdmin,
  setIsAdmin,
  onResetData,
  isResetting
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            onClick={() => setCurrentTab('events')} 
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-gray-900 via-indigo-950 to-indigo-800 bg-clip-text text-transparent">
                EventPulse
              </span>
              <span className="hidden sm:inline-block ml-2 px-2 py-0.5 text-xs font-semibold rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                Portal
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setCurrentTab('events')}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 text-sm font-medium rounded-lg transition-colors ${
                currentTab === 'events'
                  ? 'bg-indigo-50 text-indigo-700 font-semibold'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Explore Events
            </button>

            <button
              onClick={() => setCurrentTab('my-tickets')}
              className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 text-sm font-medium rounded-lg transition-colors ${
                currentTab === 'my-tickets'
                  ? 'bg-indigo-50 text-indigo-700 font-semibold'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Ticket className="w-4 h-4" />
              <span>My Tickets</span>
            </button>

            <button
              onClick={() => {
                setIsAdmin(true);
                setCurrentTab('admin');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 text-sm font-medium rounded-lg transition-colors ${
                currentTab === 'admin'
                  ? 'bg-amber-500 text-white font-semibold shadow-xs shadow-amber-200'
                  : 'text-gray-700 hover:bg-amber-50 hover:text-amber-700 border border-gray-200'
              }`}
            >
              <Shield className="w-4 h-4 text-amber-500 currentTab === 'admin' ? 'text-white' : ''" />
              <span>Admin Portal</span>
            </button>
          </nav>

          {/* Controls & Quick Actions */}
          <div className="flex items-center gap-2">
            {/* Reset Seed Data */}
            <button
              onClick={onResetData}
              disabled={isResetting}
              title="Reset demo data to initial state"
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors text-xs flex items-center gap-1 border border-gray-200"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isResetting ? 'animate-spin text-indigo-600' : ''}`} />
              <span className="hidden md:inline">Reset Demo</span>
            </button>

            {/* Admin Mode Toggle Indicator */}
            <div className="flex items-center bg-gray-100 p-1 rounded-xl border border-gray-200 text-xs">
              <button
                type="button"
                onClick={() => {
                  setIsAdmin(false);
                  if (currentTab === 'admin') setCurrentTab('events');
                }}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition-all ${
                  !isAdmin ? 'bg-white text-gray-800 shadow-xs font-semibold' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Participant</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAdmin(true);
                  setCurrentTab('admin');
                }}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition-all ${
                  isAdmin ? 'bg-indigo-600 text-white shadow-xs font-semibold' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Admin</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
