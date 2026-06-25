/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { GoogleUser, LogEntry } from "../types";
import { ShieldCheck, Mail, Calendar, Key, RefreshCw, Terminal, Clock, Lock } from "lucide-react";

interface DashboardProps {
  user: GoogleUser;
  logs: LogEntry[];
  isDemoMode: boolean;
  clearLogs: () => void;
}

export function Dashboard({ user, logs, isDemoMode, clearLogs }: DashboardProps) {
  // Extract a readable last sign in time
  const lastSignIn = user.lastSignInTime 
    ? new Date(user.lastSignInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : "Just now";

  return (
    <div id="dashboard-layout" className="space-y-6">
      
      {/* 3-Column Bento Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Identity Provider */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)]" id="card-identity-provider">
          <div className="text-[12px] uppercase tracking-wider text-[#94A3B8] font-bold mb-4">
            Identity Provider
          </div>
          <div className="text-[28px] font-bold text-[#1E293B]">
            Google
          </div>
          <div className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold mt-2 ${
            isDemoMode
              ? "bg-amber-100 text-amber-800"
              : "bg-[#DCFCE7] text-[#166534]"
          }`}>
            {isDemoMode ? "Simulated Session" : "Verified OAuth"}
          </div>
        </div>

        {/* Card 2: Firebase Connection */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)]" id="card-firebase-status">
          <div className="text-[12px] uppercase tracking-wider text-[#94A3B8] font-bold mb-4">
            Firebase Status
          </div>
          <div className="text-[28px] font-bold text-[#1E293B]">
            {isDemoMode ? "Sandbox" : "Connected"}
          </div>
          <div className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold mt-2 ${
            isDemoMode
              ? "bg-amber-50 text-amber-700 border border-amber-200"
              : "bg-[#DCFCE7] text-[#166534]"
          }`}>
            {isDemoMode ? "v9+ Simulated Core" : "v10.7.1 Active"}
          </div>
        </div>

        {/* Card 3: Last Sign-In */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)]" id="card-last-sign-in">
          <div className="text-[12px] uppercase tracking-wider text-[#94A3B8] font-bold mb-4">
            Last Sign-In
          </div>
          <div className="text-[28px] font-bold text-[#1E293B]">
            {lastSignIn}
          </div>
          <div className="inline-block px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 mt-2">
            UID: {user.uid.slice(0, 10)}...
          </div>
        </div>

      </div>

      {/* Main Core Section: Left (Profile details & secure params) & Right (Log telemetry) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Profile Card & Details */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)]" id="profile-detailed-card">
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <img
                  referrerPolicy="no-referrer"
                  src={user.photoURL || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"}
                  alt={user.displayName || "Google User"}
                  className="w-20 h-20 rounded-full object-cover border-2 border-[#DBEAFE] shadow-sm"
                  id="profile-avatar-large"
                />
                <div className="absolute -bottom-1 -right-1 bg-[#2563EB] border-2 border-white text-white p-1 rounded-full shadow">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
              </div>

              <h3 className="text-lg font-bold text-[#1E293B] mt-3" id="profile-name-large">
                {user.displayName || "Google User"}
              </h3>
              <p className="text-xs text-[#64748B] mt-1 flex items-center gap-1.5 justify-center">
                <Mail className="w-3.5 h-3.5 text-[#94A3B8]" />
                <span>{user.email || "no-email@gmail.com"}</span>
              </p>
            </div>

            <div className="border-t border-[#F1F5F9] mt-6 pt-4 space-y-3 text-xs text-[#475569]">
              <div className="flex justify-between items-center">
                <span className="text-[#94A3B8] font-semibold">PROVIDER</span>
                <span className="font-bold text-[#334155]">{user.providerId}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#94A3B8] font-semibold">EMAIL VERIFIED</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  user.emailVerified ? "bg-[#DCFCE7] text-[#166534]" : "bg-rose-50 text-rose-700"
                }`}>
                  {user.emailVerified ? "Yes" : "No"}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#94A3B8] font-semibold">SECURE PARAMS</span>
                <span className="font-mono text-[#475569] font-bold text-[10px]">prompt: 'select_account'</span>
              </div>
            </div>
          </div>

          {/* Secure Parameters Card */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)]">
            <div className="flex items-center gap-2 text-[#334155] font-bold text-xs mb-2">
              <Lock className="w-4 h-4 text-[#2563EB]" />
              <span>Forced Account Chooser</span>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Every authentication query triggers <code>prompt: 'select_account'</code>. This explicitly tells the Google Identity Service to prompt the account picker, bypassing automatic token reuse.
            </p>
          </div>
        </div>

        {/* Logs & Token payload */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Logs Terminal */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] flex flex-col h-[350px]">
            <div className="flex justify-between items-center mb-4">
              <div className="text-[12px] uppercase tracking-wider text-[#94A3B8] font-bold">
                Authentication Configuration Logs
              </div>
              <button
                onClick={clearLogs}
                className="text-[11px] font-semibold text-[#64748B] hover:text-[#EF4444] px-2.5 py-1 rounded bg-[#F1F5F9] hover:bg-[#FEF2F2] transition-colors"
                id="clear-logs-btn"
              >
                Clear logs
              </button>
            </div>

            <div className="flex-1 bg-[#F8FAFC] border border-[#F1F5F9] rounded-lg p-4 font-mono text-xs text-[#475569] overflow-y-auto leading-relaxed space-y-1.5 scrollbar-thin">
              {logs.length === 0 ? (
                <div className="text-slate-400 italic text-center pt-24">[SYSTEM] Awaiting next identity assertion event...</div>
              ) : (
                logs.map((log) => (
                  <div key={log.id} className="border-b border-[#F1F5F9]/60 pb-1 last:border-0">
                    <span className="text-[#94A3B8] font-semibold mr-1.5">[{log.timestamp}]</span>
                    <span className="text-[#2563EB] font-bold mr-1.5">{log.event}:</span>
                    <span className="text-[#334155]">{log.details}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Token Inspector panel */}
          <div className="bg-slate-900 rounded-2xl p-5 shadow-lg text-slate-300 font-mono text-xs">
            <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-slate-200 text-[11px]">Parsed ID Token Decryption</span>
              </div>
              <span className="text-[10px] text-slate-500">Bearer Payload</span>
            </div>
            <pre className="overflow-x-auto text-emerald-400 max-h-36 scrollbar-thin text-[11px]">
              {JSON.stringify(
                {
                  uid: user.uid,
                  name: user.displayName,
                  email: user.email,
                  avatar: user.photoURL,
                  verified: user.emailVerified,
                  params: { prompt: "select_account" }
                },
                null,
                2
              )}
            </pre>
          </div>

        </div>

      </div>

    </div>
  );
}
