import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react';
import { useColorScheme } from 'react-native';

import { Colors, type ThemeColors } from '@/constants/theme';

export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

type ThemeContextValue = {
  colors: ThemeColors;
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setPreference: (preference: ThemePreference) => Promise<void>;
};

const STORAGE_KEY = 'noptrix.theme.preference';
const ThemeContext = createContext<ThemeContextValue | null>(null);

function isThemePreference(value: string | null): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system';
}

export function SignatureThemeProvider({ children }: PropsWithChildren) {
  const systemScheme = useColorScheme();
  const [preference, setPreferenceState] = useState<ThemePreference>('system');
  const [isReady, setIsReady] = useState(false);
  const pendingWrites = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    let active = true;

    AsyncStorage.getItem(STORAGE_KEY)
      .then((storedPreference) => {
        if (!active) return;
        if (storedPreference !== null && !isThemePreference(storedPreference)) {
          console.warn('Ignoring an invalid saved NOPTRIX theme preference.');
        }
        setPreferenceState(
          isThemePreference(storedPreference) ? storedPreference : 'system',
        );
      })
      .catch((error: unknown) => {
        console.error('Unable to load the saved NOPTRIX theme preference.', error);
      })
      .finally(() => {
        if (active) setIsReady(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const setPreference = useCallback((nextPreference: ThemePreference) => {
    setPreferenceState(nextPreference);
    const write = pendingWrites.current.then(() =>
      AsyncStorage.setItem(STORAGE_KEY, nextPreference),
    );
    pendingWrites.current = write.catch(() => undefined);
    return write;
  }, []);

  const resolvedTheme: ResolvedTheme =
    preference === 'system'
      ? systemScheme === 'dark'
        ? 'dark'
        : 'light'
      : preference;
  const value = useMemo(
    () => ({
      colors: Colors[resolvedTheme],
      preference,
      resolvedTheme,
      setPreference,
    }),
    [preference, resolvedTheme, setPreference],
  );

  return (
    <ThemeContext.Provider value={value}>
      {isReady ? children : null}
    </ThemeContext.Provider>
  );
}

export function useSignatureTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useSignatureTheme must be used within SignatureThemeProvider.');
  }
  return context;
}

export function useResolvedColorScheme() {
  return useSignatureTheme().resolvedTheme;
}
