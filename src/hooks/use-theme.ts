import { useSignatureTheme } from '@/providers/theme-provider';

export function useTheme() {
  return useSignatureTheme().colors;
}
