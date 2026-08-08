import { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import apiClient from '../services/apiClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // session holds the logged-in user's public info (no password).
  // The real JWT is kept separately in localStorage as 'wms_token',
  // and apiClient automatically attaches it to every API request.
  const [session, setSession] = useLocalStorage('wms_session', null);

  async function signup({ name, email, password }) {
    try {
      const { data } = await apiClient.post('/auth/register', { name, email, password });
      localStorage.setItem('wms_token', data.token);
      setSession(data.user);
      return { ok: true };
    } catch (error) {
      return { ok: false, message: error.response?.data?.message || 'Sign up failed.' };
    }
  }

  async function login({ email, password }) {
    try {
      const { data } = await apiClient.post('/auth/login', { email, password });
      localStorage.setItem('wms_token', data.token);
      setSession(data.user);
      return { ok: true };
    } catch (error) {
      return { ok: false, message: error.response?.data?.message || 'Incorrect email or password.' };
    }
  }

  function logout() {
    localStorage.removeItem('wms_token');
    setSession(null);
  }

  return (
    <AuthContext.Provider value={{ user: session, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
