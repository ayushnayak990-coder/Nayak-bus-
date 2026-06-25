/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { AlertCircle, HelpCircle } from "lucide-react";

interface LogoutModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function LogoutModal({ isOpen, onConfirm, onCancel }: LogoutModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div id="logout-confirm-overlay" className="fixed inset-0 bg-[#0F172A]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            id="logout-confirm-dialog"
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="bg-white rounded-[24px] w-full max-w-[400px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] p-8 border border-[#E2E8F0] text-center"
          >
            <div className="flex flex-col items-center">
              {/* Animated Warning Icon */}
              <div className="w-[56px] h-[56px] rounded-full bg-[#FEF2F2] flex items-center justify-center mb-5" id="modal-logout-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
              </div>

              <h2 className="text-[18px] font-bold text-[#1E293B] mb-3" id="logout-modal-title">
                Confirm Logout
              </h2>
              
              <p className="text-[#64748B] text-[15px] leading-relaxed mb-6" id="logout-modal-message">
                Are you sure you want to log out of your account? You will need to select your Google account again to sign back in.
              </p>

              {/* Confirm & Cancel Buttons */}
              <div className="flex gap-3 w-full">
                <button
                  onClick={onCancel}
                  className="flex-1 py-3 rounded-[10px] font-semibold text-[14px] bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0] transition-colors focus:outline-none"
                  id="logout-btn-no"
                >
                  Cancel
                </button>
                <button
                  onClick={onConfirm}
                  className="flex-1 py-3 rounded-[10px] font-semibold text-[14px] bg-[#EF4444] text-white hover:bg-[#DC2626] transition-colors focus:outline-none"
                  id="logout-btn-yes"
                >
                  Yes, Log Out
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
