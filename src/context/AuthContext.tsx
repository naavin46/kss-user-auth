import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext } from 'react';

const API_URL = 'http://localhost:3000';
const STORAGE_KEYS = { TOKEN: 'token', USER: 'user' };

export const AuthContext = createContext(undefined);

const storage = {
  set: async (key, value) => {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  },
  get: async (key) => {
    const value = await AsyncStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  },
  clear: async (keys) => {
    await AsyncStorage.multiRemove(keys);
  },
};

const api = {
  call: async (endpoint, method, body) => {
    const token = await storage.get(STORAGE_KEYS.TOKEN);
    const headers = { 'Content-Type': 'application/json' };

    if (token && method !== 'POST') {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
      method,
      headers,
      ...(body && { body: JSON.stringify(body) }),
    };

    const res = await fetch(`${API_URL}${endpoint}`, config);

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || `Request failed with status ${res.status}`);
    }

    return res.json();
  },
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const userData = await storage.get(STORAGE_KEYS.USER);
        if (userData) {
          setUser(userData);
        }
      } catch (err) {
        console.error('Failed to restore session:', err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    setError('');
    try {
      const { token, user: userData } = await api.call('/login', 'POST', {
        email,
        password,
      });
      await storage.set(STORAGE_KEYS.TOKEN, token);
      await storage.set(STORAGE_KEYS.USER, userData);
      setUser(userData);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'An error occurred';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (email, password, name) => {
    setLoading(true);
    setError('');
    try {
      const { token, user: userData } = await api.call('/signup', 'POST', {
        email,
        password,
        name,
      });
      await storage.set('token', token);
      await storage.set('user', userData);
      setUser(userData);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'An error occurred';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await api.call('/logout', 'POST', null);
    } catch (err) {
      console.error('Logout request failed:', err);
    } finally {
      await storage.clear();
      setUser(null);
      setLoading(false);
    }
  };

  const value = { user, loading, error, login, signup, logout };
  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  ) as any;
};

export default AuthProvider;
