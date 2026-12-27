"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import type { InitialMfaSetupResponse } from "../types/initial-mfa-setup.types";

type InitialMfaSetupContextValue = {
  enrollmentToken: string | null;
  setEnrollmentSession: (session: InitialMfaSetupResponse) => void;
  clearEnrollmentSession: () => void;
  hasValidEnrollmentSession: () => boolean;
};

const InitialMfaSetupContext =
  createContext<InitialMfaSetupContextValue | null>(null);

export function InitialMfaSetupProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [session, setEnrollmentSession] = useState<InitialMfaSetupResponse | null>(null);
  const enrollmentToken = session?.enrollment_token ?? null;

  const clearEnrollmentSession = useCallback(() => {
    setEnrollmentSession(null);
  }, []);

  useEffect(() => {
    if (!session) return;
    const remaining = Date.parse(session.expires_at) - Date.now();
    const timer = window.setTimeout(clearEnrollmentSession, Math.max(0, remaining));
    return () => window.clearTimeout(timer);
  }, [session, clearEnrollmentSession]);

  const hasValidEnrollmentSession = useCallback(() => {
    return Boolean(session?.enrollment_token.trim() && Date.parse(session.expires_at) > Date.now());
  }, [session]);

  const value = useMemo(
    () => ({
      enrollmentToken,
      setEnrollmentSession,
      clearEnrollmentSession,
      hasValidEnrollmentSession,
    }),
    [
      enrollmentToken,
      setEnrollmentSession,
      clearEnrollmentSession,
      hasValidEnrollmentSession,
    ],
  );

  return (
    <InitialMfaSetupContext.Provider value={value}>
      {children}
    </InitialMfaSetupContext.Provider>
  );
}

export function useInitialMfaSetupContext() {
  const context = useContext(InitialMfaSetupContext);

  if (!context) {
    throw new Error(
      "useInitialMfaSetupContext must be used within InitialMfaSetupProvider.",
    );
  }

  return context;
}