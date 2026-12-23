import { createContext, useContext, useState } from 'react';
import { ROLES, ROLE_PERMISSIONS } from '../utils/formatters';

const AuthContext = createContext(null);

const DEMO_PROFILES = {
  [ROLES.ADMIN]: {
    id: 'USR-001',
    name: 'Hiba Shoaib',
    email: 'hiba.shoaib@cyberrazor.local',
    role: ROLES.ADMIN,
    title: 'SOC Lead & Platform Administrator',
    department: 'Cybersecurity Operations',
    avatarInitials: 'HS',
  },
  [ROLES.ANALYST]: {
    id: 'USR-002',
    name: 'Areesha Asif',
    email: 'areesha.asif@cyberrazor.local',
    role: ROLES.ANALYST,
    title: 'Senior Digital Forensics Analyst',
    department: 'Threat & Forensic Investigation',
    avatarInitials: 'AA',
  },
  [ROLES.RESPONDER]: {
    id: 'USR-003',
    name: 'Fiza Sagheer',
    email: 'fiza.sagheer@cyberrazor.local',
    role: ROLES.RESPONDER,
    title: 'Incident Responder & Reviewer',
    department: 'Incident Response Governance',
    avatarInitials: 'FS',
  },
};

const STORAGE_KEY = 'cyber_razor_demo_session';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore storage errors
    }
    return null;
  });

  const login = (role = ROLES.ADMIN, customEmail = '') => {
    const profile = DEMO_PROFILES[role] || DEMO_PROFILES[ROLES.ADMIN];
    const sessionUser = {
      ...profile,
      email: customEmail ? customEmail : profile.email,
      isDemoSession: true,
      authenticatedAt: new Date().toISOString(),
    };
    setUser(sessionUser);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessionUser));
    } catch {
      // ignore
    }
    return sessionUser;
  };

  const switchRole = (role) => {
    return login(role);
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const permissions = user ? ROLE_PERMISSIONS[user.role] || {} : {};

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        permissions,
        login,
        switchRole,
        logout,
        demoProfiles: DEMO_PROFILES,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
