/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider, isFirebaseConfigured } from "./firebase";
import { GoogleUser, ToastMessage, LogEntry } from "./types";

// Components
import { ToastContainer } from "./components/Toast";
import { FirebaseGuide } from "./components/FirebaseGuide";
import { MockAccountChooser } from "./components/MockAccountChooser";
import { LogoutModal } from "./components/LogoutModal";
import { Dashboard } from "./components/Dashboard";
import { UnauthorizedDomainModal } from "./components/UnauthorizedDomainModal";

// Icons
import { 
  LogIn, 
  LogOut, 
  Sparkles, 
  ShieldCheck, 
  Database, 
  AlertCircle,
  HelpCircle,
  Activity,
  Github
} from "lucide-react";

export default function App() {
  const [user, setUser] = useState<GoogleUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [showAccountChooser, setShowAccountChooser] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [demoModeActive, setDemoModeActive] = useState(!isFirebaseConfigured);
  const [unauthorizedDomain, setUnauthorizedDomain] = useState<string | null>(null);
  const [copiedDomain, setCopiedDomain] = useState(false);

  // User Email from Metadata for customization
  const metaUserEmail = "ayushnayak990@gmail.com";

  // Helper to add toast notifications
  const addToast = (message: string, type: "success" | "error" | "info" = "success") => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    // Auto remove after 4 seconds
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Helper to add session logs
  const addLog = (event: string, details: string, icon = "activity") => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const id = Math.random().toString(36).substring(2, 9);
    setLogs((prev) => [{ id, timestamp, event, details, icon }, ...prev]);
  };

  const clearLogs = () => {
    setLogs([]);
    addToast("Session logs cleared", "info");
  };

  // Listen to Firebase Auth state if configured and not in simulation
  useEffect(() => {
    if (isFirebaseConfigured && auth && !demoModeActive) {
      setLoading(true);
      addLog("Firebase Service Listener", "Subscribed to onAuthStateChanged events");
      
      const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser) {
          const mappedUser: GoogleUser = {
            uid: firebaseUser.uid,
            displayName: firebaseUser.displayName,
            email: firebaseUser.email,
            photoURL: firebaseUser.photoURL,
            emailVerified: firebaseUser.emailVerified,
            providerId: firebaseUser.providerData[0]?.providerId || "google.com",
            lastSignInTime: firebaseUser.metadata.lastSignInTime,
          };
          setUser(mappedUser);
          addLog("Auth Status Synced", `Logged in as ${mappedUser.displayName} (${mappedUser.email})`);
        } else {
          setUser(null);
          addLog("Auth Status Synced", "No authenticated user session detected");
        }
        setLoading(false);
      }, (error) => {
        console.error("Firebase auth state listener error:", error);
        addToast("Error syncing authentication state", "error");
        setLoading(false);
      });

      return () => unsubscribe();
    } else {
      // In simulation mode, check if there's a cached user session
      const cachedUser = localStorage.getItem("gauth_sim_user");
      if (cachedUser) {
        try {
          const parsedUser = JSON.parse(cachedUser);
          setUser(parsedUser);
          addLog("Session Restored", `Restored offline simulator session for ${parsedUser.displayName}`);
          addToast(`Welcome back, ${parsedUser.displayName || "User"}!`, "success");
        } catch (e) {
          localStorage.removeItem("gauth_sim_user");
        }
      } else {
        setUser(null);
        addLog("Initialization", "Demo Simulator ready. Offline sandboxed mode active.");
      }
    }
  }, [demoModeActive]);

  // Handle Sign In Trigger
  const handleLoginClick = () => {
    if (isFirebaseConfigured && !demoModeActive) {
      // Real Firebase login
      setLoading(true);
      addLog("Sign-In Requested", "Launching Google Account Selection Popup with prompt: 'select_account'");
      
      signInWithPopup(auth, googleProvider)
        .then((result) => {
          const firebaseUser = result.user;
          const mappedUser: GoogleUser = {
            uid: firebaseUser.uid,
            displayName: firebaseUser.displayName,
            email: firebaseUser.email,
            photoURL: firebaseUser.photoURL,
            emailVerified: firebaseUser.emailVerified,
            providerId: firebaseUser.providerData[0]?.providerId || "google.com",
            lastSignInTime: firebaseUser.metadata.lastSignInTime,
          };
          setUser(mappedUser);
          addToast(`Successfully logged in as ${mappedUser.displayName}!`, "success");
          addLog("Login Success", `Federated credentials verified for UID: ${mappedUser.uid}`);
        })
        .catch((error: any) => {
          console.error("Firebase Google Auth Error:", error);
          let errorMsg = "Google Sign-In failed or was cancelled.";
          if (error.code === "auth/popup-blocked") {
            errorMsg = "Popup was blocked by your browser. Please allow popups for this site.";
          } else if (error.code === "auth/unauthorized-domain" || error.message?.includes("unauthorized-domain")) {
            errorMsg = "Firebase error: This domain is not authorized in Firebase Console.";
            setUnauthorizedDomain(window.location.hostname);
          }
          addToast(errorMsg, "error");
          addLog("Login Error", `Code: ${error.code || "unknown"}. Message: ${error.message || "Domain unauthorized"}`);
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      // Trigger simulation popup
      setShowAccountChooser(true);
      addLog("Account Chooser Triggered", "User prompted to choose/add accounts via Simulator Selector modal");
    }
  };

  // Handle Mock account selection
  const handleSelectMockAccount = (email: string, name: string, photo: string) => {
    setShowAccountChooser(false);
    setLoading(true);
    addLog("Popup Account Selected", `Authenticating credentials for account: ${email}`);

    // Simulate Network Request Delay
    setTimeout(() => {
      const mockUser: GoogleUser = {
        uid: "mock-google-uid-" + Math.random().toString(36).substring(2, 12),
        displayName: name,
        email: email,
        photoURL: photo,
        emailVerified: true,
        providerId: "google.com",
        lastSignInTime: new Date().toUTCString(),
      };
      
      setUser(mockUser);
      localStorage.setItem("gauth_sim_user", JSON.stringify(mockUser));
      setLoading(false);
      addToast(`Logged in successfully as ${name}!`, "success");
      addLog("OAuth Handshake Success", `Simulated Google verification completed for ${email}`);
    }, 1200);
  };

  // Logout actions
  const triggerLogoutModal = () => {
    setShowLogoutConfirm(true);
  };

  const handleLogoutConfirm = () => {
    setShowLogoutConfirm(false);
    setLoading(true);
    addLog("Sign-Out Initiated", "Clearing active sessions and federated tokens");

    if (isFirebaseConfigured && !demoModeActive) {
      signOut(auth)
        .then(() => {
          setUser(null);
          addToast("You have been logged out successfully.", "success");
          addLog("Sign-Out Success", "Firebase session cleared successfully");
        })
        .catch((error) => {
          console.error("Sign-out error:", error);
          addToast("Failed to complete sign out.", "error");
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      // Clear simulation cache
      setTimeout(() => {
        localStorage.removeItem("gauth_sim_user");
        setUser(null);
        setLoading(false);
        addToast("Logged out from simulated session.", "success");
        addLog("Sign-Out Success", "Demo Simulator session database cleared");
      }, 800);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B] flex flex-col font-sans transition-colors duration-300 antialiased selection:bg-[#2563EB]/10 selection:text-[#2563EB]">
      
      {/* APP HEADER */}
      <header id="app-header" className="h-[72px] bg-white border-b border-[#E2E8F0] px-8 flex items-center justify-between shadow-[0_1px_3px_rgba(0,0,0,0.05)] sticky top-0 z-40">
        <div className="max-w-7xl w-full mx-auto flex justify-between items-center">
          
          {/* Logo Brand left side */}
          <div className="flex items-center gap-3 font-bold text-[20px] text-[#2563EB] select-none" id="header-logo-brand">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#2563EB]">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <span>NexusAuth</span>
          </div>

          {/* Connection Status Badge in center */}
          <div className="hidden md:flex items-center gap-3 px-4 py-1.5 bg-[#F8FAFC] rounded-full border border-[#E2E8F0]" id="header-connection-badge">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${(isFirebaseConfigured && !demoModeActive) ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`}></span>
              <span className="text-[10px] font-bold text-[#64748B] tracking-wide uppercase">
                {(isFirebaseConfigured && !demoModeActive) ? 'Real Firebase Active' : 'Interactive Sandbox Mode'}
              </span>
            </div>
            
            <span className="w-[1px] h-3 bg-slate-200"></span>

            <button
              onClick={() => {
                const newMode = !demoModeActive;
                setDemoModeActive(newMode);
                setUser(null);
                addLog("Mode Switched", `User toggled authentication framework to ${newMode ? "Demo Simulator" : "Real Firebase Provider"}`);
                addToast(`Switched to ${newMode ? "Simulation Sandbox" : "Real Firebase Auth"}!`, "info");
              }}
              className="text-[10px] font-extrabold text-[#2563EB] hover:text-[#1D4ED8] transition-colors cursor-pointer uppercase tracking-wider"
              id="mode-toggle-btn"
            >
              {demoModeActive ? "Switch to Firebase" : "Switch to Sandbox"}
            </button>
          </div>

          {/* User Profile display or actions on right side */}
          <div className="flex items-center gap-5">
            {user ? (
              <div id="header-user-section" className="flex items-center gap-5">
                {/* User avatar and name side-by-side */}
                <div className="flex items-center gap-3">
                  {/* Circular Profile Avatar */}
                  <img
                    referrerPolicy="no-referrer"
                    src={user.photoURL || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"}
                    alt={user.displayName || "Avatar"}
                    className="w-10 h-10 rounded-full object-cover border-2 border-[#DBEAFE] shadow-sm"
                    id="header-user-avatar"
                  />
                  <span className="hidden sm:inline font-semibold text-[14px] text-[#334155]" id="header-user-name">
                    {user.displayName || "Google User"}
                  </span>
                </div>

                {/* Logout Button */}
                <button
                  onClick={triggerLogoutModal}
                  className="px-4 py-2 rounded-lg bg-white border border-[#E2E8F0] text-[#64748B] text-[13px] font-semibold cursor-pointer transition-all hover:bg-[#FEF2F2] hover:text-[#EF4444] hover:border-[#FEE2E2]"
                  title="Sign Out of Session"
                  id="header-logout-btn"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={handleLoginClick}
                className="px-4 py-2 rounded-lg bg-[#2563EB] text-white text-[13px] font-bold hover:bg-[#1D4ED8] shadow-sm transition-all"
                id="header-login-btn"
              >
                Sign In with Google
              </button>
            )}
          </div>

        </div>
      </header>

      {/* MAIN LAYOUT CANVAS */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-8 flex flex-col justify-center">
        
        {loading && !showAccountChooser ? (
          // Loading spinner view
          <div id="global-loading-spinner" className="flex flex-col items-center justify-center py-24 text-center">
            <div className="relative flex items-center justify-center">
              <div className="w-12 h-12 rounded-full border-4 border-slate-100 border-t-indigo-600 animate-spin"></div>
              <div className="absolute w-4 h-4 rounded-full bg-indigo-600/20 animate-ping"></div>
            </div>
            <p className="text-xs font-bold text-slate-500 tracking-wider uppercase mt-4">
              Authenticating Credentials...
            </p>
            <p className="text-[11px] text-slate-400 mt-1">
              Verifying security headers & establishing session
            </p>
          </div>
        ) : user ? (
          // Authenticated Logged In State
          <div id="authenticated-view" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/50 pb-5">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="w-5.5 h-5.5 text-indigo-600" />
                  <span>Authenticated Active Portal</span>
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Manage your active Google credential tokens and explore system telemetry
                </p>
              </div>

              {demoModeActive && (
                <div className="bg-amber-50 border border-amber-100 text-amber-800 text-[11px] px-3 py-1.5 rounded-xl flex items-center gap-2 max-w-xs">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                  <span>Interactive sandbox environment. Changes persist locally.</span>
                </div>
              )}
            </div>

            <Dashboard 
              user={user} 
              logs={logs} 
              isDemoMode={demoModeActive}
              clearLogs={clearLogs}
            />
          </div>
        ) : (
          // Logged Out State view
          <div id="logged-out-view" className="max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center py-8">
            
            {/* Left Box: Elegant welcome branding */}
            <div className="md:col-span-7 space-y-6 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-bold tracking-wider uppercase rounded-full border border-indigo-100/50">
                <Sparkles className="w-3 h-3 text-indigo-600" />
                <span>Next-Gen Identity Federation</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
                Implement <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Google Login</span> beautifully with Firebase.
              </h2>

              <p className="text-sm text-slate-500 leading-relaxed max-w-lg mx-auto md:mx-0">
                A pristine, robust web application showcasing modular Firebase authentication rules, complete with adaptive account selection settings, custom confirmation dialog boxes, and detailed session auditing metrics.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-md mx-auto md:mx-0">
                <div className="p-3.5 bg-white border border-slate-200/60 rounded-2xl flex items-start gap-3">
                  <span className="p-1.5 bg-blue-50 text-blue-600 rounded-lg font-bold text-xs">01</span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Account Selection Force</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">Always prompts to choose Google accounts.</p>
                  </div>
                </div>

                <div className="p-3.5 bg-white border border-slate-200/60 rounded-2xl flex items-start gap-3">
                  <span className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg font-bold text-xs">02</span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Session Audit Console</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">Watch credential handshakes in real-time.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Box: Action login panel */}
            <div className="md:col-span-5 flex flex-col gap-6">
              <div className="bg-white border border-slate-200/70 shadow-xl rounded-3xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
                
                {/* Decorative glow */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>

                <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-6 shadow-inner">
                  <span className="text-3xl font-black tracking-tight select-none">G</span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900">
                  Welcome Back
                </h3>
                
                <p className="text-xs text-slate-400 mt-1.5 mb-8">
                  Sign in securely with your Google account credentials to establish your cloud session
                </p>

                {/* SIGN IN WITH GOOGLE BUTTON */}
                <button
                  onClick={handleLoginClick}
                  className="w-full flex items-center justify-center gap-3 px-5 py-3 rounded-2xl text-sm font-bold border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 hover:border-slate-300 shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 cursor-pointer"
                  id="google-signin-btn"
                >
                  {/* Flat Google logo SVG */}
                  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
                    <path
                      fill="#EA4335"
                      d="M23.49 12.27c0-.83-.07-1.63-.2-2.4H12v4.54h6.44a5.5 5.5 0 01-2.39 3.61v3h3.86c2.26-2.08 3.58-5.14 3.58-8.75z"
                    />
                    <path
                      fill="#4285F4"
                      d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.36v3.1A12 12 0 0012 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.27 14.29a7.2 7.2 0 010-4.58V6.6H1.36a12 12 0 000 10.79l3.91-3.1z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.43-3.43A11.93 11.93 0 0012 0 12 12 0 001.36 6.6l3.91 3.1c.95-2.85 3.6-4.95 6.73-4.95z"
                    />
                  </svg>
                  <span>Sign in with Google</span>
                </button>

                <div className="mt-6 flex flex-col items-center gap-3 w-full" id="login-framework-status">
                  <div className="flex items-center gap-1.5 text-[10px] text-[#94A3B8] font-bold tracking-wider uppercase">
                    <Database className="w-3.5 h-3.5 text-[#94A3B8]" />
                    <span>{(isFirebaseConfigured && !demoModeActive) ? "Connected to Firebase Instance" : "Interactive Sandbox Mode"}</span>
                  </div>

                  {(!demoModeActive && isFirebaseConfigured) && (
                    <button
                      onClick={() => {
                        setDemoModeActive(true);
                        addLog("Demo Activated", "Switched to Interactive Sandbox Simulator mode for zero-friction testing");
                        addToast("Simulation sandbox active. Click 'Sign in with Google' to choose a test profile!", "success");
                      }}
                      className="text-[11px] font-bold text-[#2563EB] hover:text-[#1D4ED8] hover:underline flex items-center gap-1 cursor-pointer transition-all"
                      id="login-switch-sandbox-btn"
                    >
                      <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                      <span>Prefer Interactive Simulator? Switch to Sandbox</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Only show the Firebase variable guidance panel if Firebase keys are missing */}
              {!isFirebaseConfigured && <FirebaseGuide />}
            </div>

          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 px-6 py-5 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
          <p className="font-medium text-slate-500">
            &copy; 2026 Google Login Web App Showcase. Made with Firebase.
          </p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-indigo-500" />
              <span>Version 1.2.0</span>
            </span>
          </div>
        </div>
      </footer>

      {/* POPUPS & DIALOGS */}
      <MockAccountChooser
        isOpen={showAccountChooser}
        onClose={() => setShowAccountChooser(false)}
        onSelectAccount={handleSelectMockAccount}
        userEmail={metaUserEmail}
      />

      <LogoutModal
        isOpen={showLogoutConfirm}
        onConfirm={handleLogoutConfirm}
        onCancel={() => setShowLogoutConfirm(false)}
      />

      <UnauthorizedDomainModal
        isOpen={!!unauthorizedDomain}
        domain={unauthorizedDomain || ""}
        onClose={() => setUnauthorizedDomain(null)}
        onActivateSandbox={() => {
          setUnauthorizedDomain(null);
          setDemoModeActive(true);
          setShowAccountChooser(true);
          addLog("Sandbox Simulation Force Switched", "User shifted authentication to zero-friction Simulator framework from Unauthorized Domain helper dialog");
          addToast("Switched to interactive simulation sandbox mode!", "success");
        }}
      />

      <ToastContainer toasts={toasts} removeToast={removeToast} />

    </div>
  );
}
