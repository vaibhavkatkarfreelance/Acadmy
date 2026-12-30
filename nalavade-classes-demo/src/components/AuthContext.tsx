"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { DEMO_STUDENT } from "@/data/academyData";

export interface StudentSession {
  id: string;
  name: string;
  email: string;
  batch: string;
  rollNo: string;
  attendance: string;
  testsCompleted: string;
}

interface AuthContextValue {
  student: StudentSession | null;
  ready: boolean;
  login: (identifier: string, password: string) => { ok: boolean; error?: string };
  loginDemo: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const STORAGE_KEY = "nalavade_demo_student_session";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [student, setStudent] = useState<StudentSession | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setStudent(JSON.parse(saved));
      }
    } catch {
      // Ignore storage errors in restricted contexts
    } finally {
      setReady(true);
    }
  }, []);

  const persist = (session: StudentSession) => {
    setStudent(session);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } catch {
      // Ignore storage errors
    }
  };

  const loginDemo = () => {
    persist({
      id: DEMO_STUDENT.id,
      name: DEMO_STUDENT.name,
      email: DEMO_STUDENT.email,
      batch: DEMO_STUDENT.batch,
      rollNo: DEMO_STUDENT.rollNo,
      attendance: DEMO_STUDENT.attendance,
      testsCompleted: DEMO_STUDENT.testsCompleted,
    });
  };

  const login = (identifier: string, password: string) => {
    const cleanId = identifier.trim().toLowerCase();
    const cleanPass = password.trim();
    const validId =
      cleanId === DEMO_STUDENT.email.toLowerCase() ||
      cleanId === DEMO_STUDENT.id.toLowerCase() ||
      cleanId === "demo";
    if (validId && cleanPass === DEMO_STUDENT.password) {
      loginDemo();
      return { ok: true };
    }
    return {
      ok: false,
      error: "Invalid demo credentials. Click 'Use Demo Account' below or enter student@nalavadeclasses.in / demo123.",
    };
  };

  const logout = () => {
    setStudent(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <AuthContext.Provider value={{ student, ready, login, loginDemo, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
