import { Redirect, SplashScreen, Stack } from 'expo-router';
import * as React from 'react';
import { useCallback, useEffect } from 'react';

import { useDisplayName } from '@/lib/hooks/use-display-name';

export default function AppLayout() {
  // ChotDon has no accounts — a stored display name is the only thing standing
  // between a fresh install and the boards, so it replaces the starter's
  // isFirstTime + auth-status gate.
  const displayName = useDisplayName();
  const hideSplash = useCallback(async () => {
    await SplashScreen.hideAsync();
  }, []);
  useEffect(() => {
    hideSplash();
  }, [hideSplash]);

  if (!displayName) {
    return <Redirect href="/onboarding" />;
  }

  // A plain stack, not the starter's demo tabs: the whole app is a list of
  // groups drilling into one board at a time.
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
    </Stack>
  );
}
