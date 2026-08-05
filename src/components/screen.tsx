import type { ReactNode } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
  children: ReactNode;
  /** Padding for the content area, e.g. "px-5 pt-6". */
  className?: string;
};

// Headers are hidden throughout and react-native-edge-to-edge is enabled, so a
// screen that does not inset itself draws its first row underneath the status
// bar and Dynamic Island, and its last row into the home-indicator strip.
//
// The insets are applied as explicit padding on a plain react-native View
// rather than via SafeAreaView: the starter re-exports SafeAreaView without
// withUniwind, so className is silently dropped on it and the screen loses its
// flex and background entirely.
export function Screen({ children, className }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-1 bg-chotdon-bg"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <View className={['flex-1', className].filter(Boolean).join(' ')}>{children}</View>
    </View>
  );
}
