import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { v4 as uuidv4 } from "uuid";

const AUTH_STORAGE_KEY = "university-erp-auth-session";
const SESSION_TIMEOUT_MINUTES = 45;

const demoAccounts = [
  {
    id: "admin-001",
    role: "admin",
    name: "Dr. Ananya Rao",
    email: "admin@university.edu",
    password: "Admin@123",
    title: "Registrar and ERP Administrator",
    department: "University Administration",
    avatar: "AR",
  },
  {
    id: "student-001",
    role: "student",
    name: "Tanishka Sharma",
    email: "student@university.edu",
    password: "Student@123",
    title: "B.Tech Computer Science",
    department: "School of Engineering",
    avatar: "TS",
  },
];

function createSession(account, rememberMe = false) {
  const now = Date.now();

  return {
    sessionId: uuidv4(),
    user: {
      id: account.id,
      role: account.role,
      name: account.name,
      email: account.email,
      title: account.title,
      department: account.department,
      avatar: account.avatar,
    },
    rememberMe,
    createdAt: now,
    expiresAt: now + SESSION_TIMEOUT_MINUTES * 60 * 1000,
  };
}

function readStoredSession() {
  try {
    const rawSession = localStorage.getItem(AUTH_STORAGE_KEY);

    if (!rawSession) {
      return null;
    }

    const parsedSession = JSON.parse(rawSession);

    if (!parsedSession?.expiresAt || parsedSession.expiresAt < Date.now()) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      return null;
    }

    return parsedSession;
  } catch {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    return null;
  }
}

function saveSession(session) {
  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
  } catch {
    console.warn("Authentication session could not be saved in local storage.");
  }
}

function clearStoredSession() {
  try {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    console.warn("Authentication session could not be removed from local storage.");
  }
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readStoredSession);
  const [authError, setAuthError] = useState("");

  const user = session?.user ?? null;
  const isAuthenticated = Boolean(user);

  useEffect(() => {
    if (!session?.expiresAt) {
      return undefined;
    }

    const remainingMilliseconds = session.expiresAt - Date.now();

    if (remainingMilliseconds <= 0) {
      setSession(null);
      clearStoredSession();
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setSession(null);
      clearStoredSession();
    }, remainingMilliseconds);

    return () => window.clearTimeout(timeoutId);
  }, [session]);

  const login = useCallback(({ email, password, role, rememberMe }) => {
    const normalizedEmail = email.trim().toLowerCase();

    const account = demoAccounts.find(
      (candidate) =>
        candidate.email.toLowerCase() === normalizedEmail &&
        candidate.password === password &&
        candidate.role === role
    );

    if (!account) {
      setAuthError("Invalid credentials for this portal role.");
      return {
        success: false,
        message: "Invalid credentials for this portal role.",
      };
    }

    const nextSession = createSession(account, rememberMe);

    setSession(nextSession);
    saveSession(nextSession);
    setAuthError("");

    return {
      success: true,
      session: nextSession,
    };
  }, []);

  const logout = useCallback(() => {
    setSession(null);
    setAuthError("");
    clearStoredSession();
  }, []);

  const clearAuthError = useCallback(() => {
    setAuthError("");
  }, []);

  const hasRole = useCallback(
    (allowedRoles) => {
      if (!user) {
        return false;
      }

      return allowedRoles.includes(user.role);
    },
    [user]
  );

  const value = useMemo(
    () => ({
      user,
      session,
      authError,
      isAuthenticated,
      login,
      logout,
      clearAuthError,
      hasRole,
      demoAccounts,
      sessionTimeoutMinutes: SESSION_TIMEOUT_MINUTES,
    }),
    [authError, clearAuthError, hasRole, isAuthenticated, login, logout, session, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}