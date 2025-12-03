import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export const useAuth = () => {
  const context = useContext(AuthContext) as any;
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
