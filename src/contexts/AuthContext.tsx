import { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'admin' | 'district' | 'mandal' | 'farmer';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  nameTE?: string;
  district?: string;
  mandal?: string;
  village?: string;
  designation?: string;
}

const DEMO_USERS: Record<UserRole, User> = {
  admin: {
    id: 'admin-001',
    name: 'Dr. Rajesh Kumar',
    role: 'admin',
    designation: 'Director of Agriculture, AP',
    district: 'All Districts',
  },
  district: {
    id: 'dist-001',
    name: 'Sri. Venkata Ramana',
    role: 'district',
    designation: 'District Agriculture Officer',
    district: 'Anantapur',
  },
  mandal: {
    id: 'mandal-001',
    name: 'Smt. Lakshmi Devi',
    role: 'mandal',
    designation: 'Mandal Agriculture Officer',
    district: 'Anantapur',
    mandal: 'Raptadu',
  },
  farmer: {
    id: 'farmer-001',
    name: 'Sri. Ramaiah',
    nameTE: 'శ్రీ. రామయ్య',
    role: 'farmer',
    district: 'Anantapur',
    mandal: 'Raptadu',
    village: 'Raptadu',
  },
};

interface AuthContextType {
  user: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
  isAuthenticated: false,
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (role: UserRole) => {
    setUser(DEMO_USERS[role]);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};
