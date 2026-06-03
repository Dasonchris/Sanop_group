import { createContext, useEffect, useMemo, useState } from 'react';
import { loginApi, logoutApi, refreshSessionApi } from '../api/auth.js';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      try {
        const response = await refreshSessionApi();
        setUser(response.user);
      } catch (error) {
        setUser(null);
      } finally {
        setInitializing(false);
      }
    }

    restoreSession();
  }, []);

  async function signIn(username, password) {
    const response = await loginApi(username, password);
    setUser(response.user);
    return response.user;
  }

  async function signOut() {
    await logoutApi();
    setUser(null);
  }

  const value = useMemo(
    () => ({ user, initializing, signIn, signOut }),
    [user, initializing],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
