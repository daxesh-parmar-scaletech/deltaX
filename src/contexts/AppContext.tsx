import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UserRole, Coach, Client } from '../types';

interface AppContextType {
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  currentUser: Coach | Client | null;
  setCurrentUser: (user: Coach | Client | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRole] = useState<UserRole>('coach');
  const [currentUser, setCurrentUser] = useState<Coach | Client | null>({
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@example.com',
    company: 'Business Growth Consultants',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400'
  } as Coach);

  return (
    <AppContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        currentUser,
        setCurrentUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};