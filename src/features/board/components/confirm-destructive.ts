import { Alert } from 'react-native';

// Stopping or cancelling an auction cannot be undone, so both go through the
// same two-button confirmation.
export function confirmDestructive(title: string, action: () => void): void {
  Alert.alert(title, undefined, [
    { text: 'Huỷ', style: 'cancel' },
    { text: 'Đồng ý', style: 'destructive', onPress: action },
  ]);
}
