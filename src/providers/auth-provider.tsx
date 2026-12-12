import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react';

import {
  loginWithEmail,
  logoutFromServer,
  refreshAuthSession,
  type AuthSession,
  type AuthUser,
} from '@/services/api/auth';

type AuthContextValue = {
  user: AuthUser | null;
  accessToken: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const STORAGE_KEY = 'noptrix.auth.session';

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const saveSession = useCallback(async (nextSession: AuthSession) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextSession));
    setSession(nextSession);
  }, []);

  const clearSession = useCallback(async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setSession(null);
  }, []);

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      try {
        const storedValue = await AsyncStorage.getItem(STORAGE_KEY);

        if (!storedValue) return;

        const stored = JSON.parse(storedValue) as AuthSession;

        if (
          !stored.refreshToken ||
          !stored.user ||
          !stored.sessionId
        ) {
          await clearSession();
          return;
        }

        const refreshed = await refreshAuthSession(stored.refreshToken);

        if (!active) return;

        await saveSession({
          user: stored.user,
          accessToken: refreshed.accessToken,
          refreshToken: refreshed.refreshToken,
          sessionId: refreshed.sessionId || stored.sessionId,
        });
      } catch (error) {
        console.warn('Unable to restore NOPTRIX session.', error);
        if (active) await clearSession();
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void restoreSession();

    return () => {
      active = false;
    };
  }, [clearSession, saveSession]);

  const signIn = useCallback(
    async (email: string, password: string) => {
      const nextSession = await loginWithEmail(email, password);
      await saveSession(nextSession);
    },
    [saveSession],
  );

  const signOut = useCallback(async () => {
    const currentSession = session;

    try {
      if (currentSession?.accessToken && currentSession.sessionId) {
        await logoutFromServer(
          currentSession.accessToken,
          currentSession.sessionId,
        );
      }
    } finally {
      await clearSession();
    }
  }, [clearSession, session]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      accessToken: session?.accessToken ?? null,
      isLoading,
      isAuthenticated: Boolean(session?.user && session.accessToken),
      signIn,
      signOut,
    }),
    [session, isLoading, signIn, signOut],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider.');
  }

  return context;
}
