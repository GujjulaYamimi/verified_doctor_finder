import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'doctor-app-auth';
const AuthContext = createContext();

const DEFAULT_DOCTORS = [
  { id: 1, name: 'Dr. Admin', email: 'doctor@example.com', password: 'doctor123', role: 'doctor' },
  { id: 2, name: 'Dr. Kavita', email: 'kavita@example.com', password: 'kavita123', role: 'doctor' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  }, [user]);

  const loginUser = (name, email) => {
    setUser({ role: 'user', name, email });
  };

  const loginDoctor = (email, password) => {
    const match = DEFAULT_DOCTORS.find((doc) => doc.email === email && doc.password === password);
    if (!match) return false;
    setUser({ role: 'doctor', name: match.name, email: match.email, doctorId: match.id });
    return true;
  };

  const logout = () => setUser(null);

  const value = useMemo(
    () => ({
      user,
      isDoctor: user?.role === 'doctor',
      isLoggedIn: Boolean(user),
      loginUser,
      loginDoctor,
      logout,
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
