import { Slot } from 'expo-router';
import { AuthProvider } from '@/providers/AuthProvider';
import QueryProvider from '@/providers/QueryProvider';
// @ts-expect-error CSS import is handled by the bundler
import '@/global.css';

export default function RootLayout() {
  return (
    <QueryProvider>
      <AuthProvider>
        <Slot />
      </AuthProvider>
    </QueryProvider>
  );
}