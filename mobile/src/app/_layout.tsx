import { Stack } from 'expo-router';
import { Providers } from '@/components/providers';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <Providers>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: 'var(--color-background)',
          },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ presentation: 'card' }} />
        <Stack.Screen name="walk/track" options={{ presentation: 'fullScreenModal' }} />
      </Stack>
    </Providers>
  );
}