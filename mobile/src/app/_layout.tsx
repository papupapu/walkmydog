import '../../global.css';
import { Stack } from 'expo-router';
import { Providers } from '@/components/providers';
import { SafeLayout } from '@/components/ui/SafeLayout';

export default function RootLayout() {
  return (
    <Providers>
      <SafeLayout>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: {
              backgroundColor: '#F9FAF7',
            },
          }}
        >
          <Stack.Screen name="(tabs)" options={{ presentation: 'card' }} />
          <Stack.Screen name="dog" options={{ presentation: 'card' }} />
          <Stack.Screen name="walk/track" options={{ presentation: 'fullScreenModal' }} />
          <Stack.Screen name="dog/edit" options={{ presentation: 'modal' }} />
        </Stack>
      </SafeLayout>
    </Providers>
  );
}