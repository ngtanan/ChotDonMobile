import type { AppStateStatus } from 'react-native';
import { focusManager } from '@tanstack/react-query';
import { AppState } from 'react-native';

// Without this, refetchInterval keeps firing while the app is backgrounded —
// a 1.5s poll loop running unattended is how an app earns a reputation for
// draining phones. Returning to the foreground triggers an immediate refetch.
export function setupAppStateFocus(): () => void {
  const subscription = AppState.addEventListener('change', (status: AppStateStatus) => {
    focusManager.setFocused(status === 'active');
  });
  return () => subscription.remove();
}
