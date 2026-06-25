import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AlertTriangle, Copy, Check, ExternalLink, Settings, ShieldAlert, Sparkles } from "lucide-react";

interface UnauthorizedDomainModalProps {
  isOpen: boolean;
  domain: string;
  onClose: () => void;
  onActivateSandbox: () => void;
}

export function UnauthorizedDomainModal({
  isOpen,
  domain,
  onClose,
  onActivateSandbox,
}: UnauthorizedDomainModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(domain);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="unauthorized-domain-overlay"
          className="fixed inset-0 bg-[#0F172A]/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
        >
          <motion.div
            id="unauthorized-domain-dialog"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="bg-white rounded-[24px] w-full max-w-[560px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.3)] p-8 border border-[#E2E8F0] relative overflow-hidden my-8"
          >
            {/* Top warning ribbon */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-amber-500"></div>

            {/* Header section */}
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center flex-shrink-0 border border-amber-100">
                <ShieldAlert className="w-6 h-6 text-amber-500" />
              </div>
              <div>
                <h2 className="text-[20px] font-bold text-[#1E293B]" id="modal-unauthorized-title">
                  Domain Authorization Required
                </h2>
                <p className="text-[#64748B] text-[13px] mt-1 leading-relaxed">
                  Firebase Authentication restricts Google OAuth popup handlers to pre-authorized hostnames for security.
                </p>
              </div>
            </div>

            {/* Domain display box */}
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 mb-6 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <span className="text-[11px] font-bold text-[#94A3B8] uppercase block mb-1">
                  Current Hostname
                </span>
                <code className="text-[14px] font-mono font-bold text-[#0F172A] break-all select-all">
                  {domain}
                </code>
              </div>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#E2E8F0] hover:bg-[#F1F5F9] text-xs font-semibold text-[#475569] transition-colors flex-shrink-0"
                title="Copy domain to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-600">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick configuration steps */}
            <div className="space-y-4 mb-8">
              <h3 className="text-xs font-bold text-[#475569] uppercase tracking-wider flex items-center gap-2">
                <Settings className="w-4 h-4 text-[#2563EB]" />
                <span>How to resolve this in 60 seconds</span>
              </h3>
              
              <ol className="text-[13px] text-[#475569] space-y-3 pl-4 list-decimal marker:font-bold marker:text-[#2563EB]">
                <li className="leading-relaxed pl-1">
                  Open your <a href="https://console.firebase.google.com/project/nayak-bus/authentication/providers" target="_blank" rel="noopener noreferrer" className="text-[#2563EB] font-bold inline-flex items-center gap-0.5 hover:underline">Firebase Console <ExternalLink className="w-3 h-3" /></a> for project <span className="font-mono bg-[#F1F5F9] px-1 py-0.5 rounded text-[11px] text-slate-700">nayak-bus</span>.
                </li>
                <li className="leading-relaxed pl-1">
                  Navigate to <strong>Authentication</strong> &gt; <strong>Settings</strong> tab &gt; <strong>Authorized Domains</strong>.
                </li>
                <li className="leading-relaxed pl-1">
                  Click <strong>Add Domain</strong>, paste <code className="font-mono bg-[#F1F5F9] px-1 rounded text-[#0F172A] font-semibold">{domain}</code>, and click save.
                </li>
              </ol>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={onActivateSandbox}
                className="flex-1 py-3 px-4 rounded-xl font-bold text-[13px] bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                id="unauthorized-btn-sandbox"
              >
                <Sparkles className="w-4 h-4" />
                <span>Switch to Simulation Mode</span>
              </button>
              
              <button
                onClick={onClose}
                className="py-3 px-5 rounded-xl font-semibold text-[13px] bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0] transition-colors"
                id="unauthorized-btn-close"
              >
                Dismiss
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
