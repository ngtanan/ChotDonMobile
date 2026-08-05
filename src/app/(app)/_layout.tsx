import { Redirect, Stack } from 'expo-router';
import * as React from 'react';

import { useDisplayName } from '@/lib/hooks/use-display-name';

export default function AppLayout() {
  // ChotDon has no accounts — a stored display name is the only thing standing
  // between a fresh install and the boards, so it replaces the starter's
  // isFirstTime + auth-status gate.
  //
  // Deliberately no splash handling here: this layout returns <Redirect> on a
  // nameless cold start and unmounts immediately, so a splash-hide placed here
  // can be dropped and leave the native splash on screen forever. It lives in
  // the root layout instead.
  const displayName = useDisplayName();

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
