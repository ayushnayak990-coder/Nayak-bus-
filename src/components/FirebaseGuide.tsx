/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Key, Eye, EyeOff, Check, Copy, HelpCircle } from "lucide-react";

export function FirebaseGuide() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const envGuideLines = [
    { key: "VITE_FIREBASE_API_KEY", desc: "Your Firebase API Key (apiKey)" },
    { key: "VITE_FIREBASE_AUTH_DOMAIN", desc: "Your Firebase Auth Domain (authDomain)" },
    { key: "VITE_FIREBASE_PROJECT_ID", desc: "Your Firebase Project ID (projectId)" },
  ];

  return (
    <div id="firebase-guide" className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-lg">
          <Key className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
            Firebase Connection Guide
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            How to configure real Firebase Auth Google Sign-In
          </p>
        </div>
      </div>

      <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
        <p className="leading-relaxed">
          This app supports both a fully interactive <strong>Simulation Mode</strong> and a <strong>Real Firebase Connection</strong>. Follow these steps to connect your own Firebase backend:
        </p>

        <ol className="list-decimal list-inside space-y-3 pl-1 text-xs">
          <li>
            Go to the <a href="https://console.firebase.google.com/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium">Firebase Console</a> and create/select a project.
          </li>
          <li>
            Enable <strong>Google Sign-In</strong> in <em>Authentication &gt; Sign-in method</em>.
          </li>
          <li>
            Add a <strong>Web App</strong> to your Firebase project to get your web configuration credentials.
          </li>
          <li>
            In Google AI Studio, click on the <strong>Settings</strong> gear or <strong>Secrets</strong> panel, and add the following environment variables:
          </li>
        </ol>

        <div className="bg-slate-100 dark:bg-slate-950 rounded-xl p-4 font-mono text-[11px] space-y-2 border border-slate-200/50 dark:border-slate-800/50">
          {envGuideLines.map((line) => (
            <div key={line.key} className="flex justify-between items-center group py-1">
              <div className="truncate">
                <span className="text-rose-600 dark:text-rose-400">{line.key}</span>
                <span className="text-slate-400 mx-2">=</span>
                <span className="text-slate-500 italic">"{line.desc}"</span>
              </div>
              <button
                onClick={() => copyToClipboard(`${line.key}="YOUR_VALUE"`, line.key)}
                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded transition-all text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                title="Copy variable format"
                id={`copy-btn-${line.key}`}
              >
                {copied === line.key ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          ))}
        </div>

        <div className="flex gap-2.5 items-start p-3 bg-indigo-50/50 dark:bg-indigo-950/20 rounded-xl border border-indigo-100/30">
          <HelpCircle className="w-4 h-4 text-indigo-500 dark:text-indigo-400 mt-0.5 flex-shrink-0" />
          <p className="text-[11px] text-indigo-700/80 dark:text-indigo-400 leading-relaxed">
            <strong>Note on redirect URLs:</strong> For Firebase Auth popups to function in the AI Studio preview window, make sure your Firebase project's authorized domains list includes <code>asia-southeast1.run.app</code> and your customized preview hostnames!
          </p>
        </div>
      </div>
    </div>
  );
}
