import { Alert } from 'react-native';
import { translate } from '@/lib/i18n';

// Stopping or cancelling an auction cannot be undone, so both go through the
// same two-button confirmation.
export function confirmDestructive(title: string, action: () => void): void {
  Alert.alert(title, undefined, [
    { text: translate('common.cancel'), style: 'cancel' },
    { text: translate('common.confirm'), style: 'destructive', onPress: action },
  ]);
}
