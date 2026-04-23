import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  email: string;
  name: string;
  picture?: string;
  provider: 'local' | 'google';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  googleLogin: () => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('flowcraft_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, _password: string) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const users = JSON.parse(localStorage.getItem('flowcraft_accounts') || '[]');
    const existingUser = users.find((u: any) => u.email === email);
    
    if (existingUser) {
      const userData: User = { email, name: existingUser.name, provider: 'local' };
      setUser(userData);
      localStorage.setItem('flowcraft_user', JSON.stringify(userData));
    } else {
      throw new Error('User not found. Please register first.');
    }
    setIsLoading(false);
  };

  const register = async (email: string, _password: string, name: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const users = JSON.parse(localStorage.getItem('flowcraft_accounts') || '[]');
    if (users.find((u: any) => u.email === email)) {
      throw new Error('Email already registered.');
    }
    
    const newUser = { email, name };
    users.push(newUser);
    localStorage.setItem('flowcraft_accounts', JSON.stringify(users));
    
    const userData: User = { email, name, provider: 'local' };
    setUser(userData);
    localStorage.setItem('flowcraft_user', JSON.stringify(userData));
    setIsLoading(false);
  };

  const googleLogin = async () => {
    setIsLoading(true);
    // Mock Google Popup
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const googleUser: User = { 
      email: 'user@google.com', 
      name: 'Google User', 
      picture: 'https://lh3.googleusercontent.com/a/default-user',
      provider: 'google' 
    };
    
    setUser(googleUser);
    localStorage.setItem('flowcraft_user', JSON.stringify(googleUser));
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('flowcraft_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, googleLogin, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
