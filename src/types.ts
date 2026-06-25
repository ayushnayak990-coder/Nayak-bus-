/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GoogleUser {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  emailVerified: boolean;
  providerId: string;
  lastSignInTime?: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

export interface LogEntry {
  id: string;
  timestamp: string;
  event: string;
  details: string;
  icon: string;
}
