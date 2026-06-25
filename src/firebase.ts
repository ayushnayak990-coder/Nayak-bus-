/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Check if Firebase keys are fully configured (always true now that we have direct details configured)
const isFirebaseConfigured = true;

let auth: any = null;
let googleProvider: any = null;

if (isFirebaseConfigured) {
  try {
    const firebaseConfig = {
      apiKey: "AIzaSyDg_9V1OojefOArRPYAK67OJk6fO0RjxdY",
      authDomain: "nayak-bus.firebaseapp.com",
      projectId: "nayak-bus",
      storageBucket: "nayak-bus.firebasestorage.app",
      messagingSenderId: "327065252569",
      appId: "1:327065252569:web:15e03c9af1a214f436c4c8",
      measurementId: "G-8KGZY34EWE"
    };

    // Initialize or get Firebase app
    const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    auth = getAuth(app);
    
    // Configure Google Auth Provider
    googleProvider = new GoogleAuthProvider();
    
    // Critical Behavior Requirement: Always force Google login account chooser
    googleProvider.setCustomParameters({
      prompt: "select_account",
    });
  } catch (error) {
    console.error("Firebase Initialization Error:", error);
  }
}

export { auth, googleProvider, isFirebaseConfigured };
