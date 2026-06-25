/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Sparkles, UserPlus, Mail, Globe, ArrowRight } from "lucide-react";

interface MockAccount {
  email: string;
  name: string;
  photo: string;
}

interface MockAccountChooserProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAccount: (email: string, name: string, photo: string) => void;
  userEmail: string;
}

export function MockAccountChooser({
  isOpen,
  onClose,
  onSelectAccount,
  userEmail,
}: MockAccountChooserProps) {
  const [customEmail, setCustomEmail] = useState("");
  const [customName, setCustomName] = useState("");
  const [showCustomForm, setShowCustomForm] = useState(false);

  // Prefilled accounts (using the user's actual email as the primary selection!)
  const prefilledAccounts: MockAccount[] = [
    {
      email: userEmail || "ayushnayak990@gmail.com",
      name: userEmail ? userEmail.split("@")[0].split(".").map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(" ") : "Ayush Nayak",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    },
    {
      email: "alex.developer@gmail.com",
      name: "Alex Rivera",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    },
    {
      email: "design.lead@gmail.com",
      name: "Sophia Chen",
      photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    },
  ];

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customEmail || !customName) return;
    
    // Simple custom email validation
    const formattedEmail = customEmail.includes("@") ? customEmail : `${customEmail}@gmail.com`;
    const photoId = Math.floor(Math.random() * 70);
    const photoUrl = `https://i.pravatar.cc/150?img=${photoId}`;
    
    onSelectAccount(formattedEmail, customName, photoUrl);
    // Reset form
    setCustomEmail("");
    setCustomName("");
    setShowCustomForm(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="mock-account-popup-overlay" className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            id="mock-account-popup"
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 15 }}
            className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-md shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800"
          >
            {/* Simulation banner */}
            <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-rose-500/10 px-6 py-2 border-b border-amber-500/10 flex items-center gap-2 justify-center text-[11px] text-amber-700 dark:text-amber-400 font-medium tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>GOOGLE ACCOUNT CHOOSER (SIMULATION MODE)</span>
            </div>

            <div className="p-8">
              {/* Google Brand Logo Icon Group */}
              <div className="flex flex-col items-center text-center mb-6">
                <div className="flex gap-1 items-center justify-center mb-4">
                  <span className="text-2xl font-bold font-sans tracking-tight">
                    <span className="text-blue-500">G</span>
                    <span className="text-red-500">o</span>
                    <span className="text-yellow-500">o</span>
                    <span className="text-blue-500">g</span>
                    <span className="text-green-500">l</span>
                    <span className="text-red-500">e</span>
                  </span>
                </div>
                
                <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100" id="popup-title">
                  Choose an account
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 flex items-center gap-1.5 justify-center">
                  to continue to <span className="font-semibold text-slate-700 dark:text-slate-300">GAuth App</span>
                </p>
              </div>

              {!showCustomForm ? (
                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {/* Account List */}
                  {prefilledAccounts.map((account) => (
                    <button
                      key={account.email}
                      onClick={() => onSelectAccount(account.email, account.name, account.photo)}
                      className="w-full text-left flex items-center gap-3.5 p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/60 border border-transparent hover:border-slate-100 dark:hover:border-slate-800 transition-all group"
                      id={`account-option-${account.email.replace(/[@.]/g, "-")}`}
                    >
                      <img
                        referrerPolicy="no-referrer"
                        src={account.photo}
                        alt={account.name}
                        className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700 shadow-sm"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {account.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {account.email}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                    </button>
                  ))}

                  {/* Add Custom Button */}
                  <button
                    onClick={() => setShowCustomForm(true)}
                    className="w-full text-left flex items-center gap-3.5 p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/60 border border-transparent hover:border-slate-100 dark:hover:border-slate-800 transition-all text-blue-600 dark:text-blue-400 group mt-1"
                    id="add-custom-account-btn"
                  >
                    <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/60 flex items-center justify-center">
                      <UserPlus className="w-4 h-4 text-blue-500" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">
                        Use another account
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Sign in with a different name or email
                      </p>
                    </div>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCustomSubmit} className="space-y-4" id="custom-account-form">
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wider">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={customName}
                        onChange={(e) => setCustomName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-sm focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 text-slate-800 dark:text-slate-200"
                        id="input-custom-name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wider">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="text"
                          required
                          value={customEmail}
                          onChange={(e) => setCustomEmail(e.target.value)}
                          placeholder="your.email@gmail.com"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-sm focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 text-slate-800 dark:text-slate-200"
                          id="input-custom-email"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowCustomForm(false)}
                      className="flex-1 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
                      id="cancel-custom-form-btn"
                    >
                      Back to Accounts
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-500/10 transition-all"
                      id="submit-custom-form-btn"
                    >
                      Select Account
                    </button>
                  </div>
                </form>
              )}

              {/* Secure note */}
              <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 flex items-center justify-center gap-2">
                <Shield className="w-3.5 h-3.5 text-slate-400" />
                <span>Encrypted Google OAuth Verification Link</span>
              </div>
            </div>

            {/* Close trigger */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs font-bold"
              id="close-mock-chooser"
            >
              Cancel
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
