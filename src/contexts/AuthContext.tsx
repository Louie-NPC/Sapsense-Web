
import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'farmer';
  assignedTrees?: string[]; // For farmers
  location?: string; // For farmers
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Mock users database
  const mockUsers = [
    {
      id: 'admin-1',
      name: 'Admin User',
      email: 'admin@gmav.com',
      password: 'admin123',
      role: 'admin' as const
    },
    {
      id: 'farmer-1',
      name: 'Juan Dela Cruz',
      email: 'juan@example.com',
      password: 'farmer123',
      role: 'farmer' as const,
      assignedTrees: ['container-1', 'container-2', 'container-3'],
      location: 'Block A, Section 1'
    },
    {
      id: 'farmer-2',
      name: 'Maria Santos',
      email: 'maria@example.com',
      password: 'farmer123',
      role: 'farmer' as const,
      assignedTrees: ['container-4', 'container-5', 'container-6'],
      location: 'Block B, Section 2'
    },
    {
      id: 'farmer-3',
      name: 'Pedro Garcia',
      email: 'pedro@example.com',
      password: 'farmer123',
      role: 'farmer' as const,
      assignedTrees: ['container-7', 'container-8', 'container-9'],
      location: 'Block A, Section 3'
    }
  ];

  useEffect(() => {
    // Check for stored session
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const foundUser = mockUsers.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const userData: User = {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
        role: foundUser.role,
        ...(foundUser.role === 'farmer' && {
          assignedTrees: foundUser.assignedTrees,
          location: foundUser.location
        })
      };
      
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
