import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '@/components/ui/screen';
import { fetchGroup } from '@/features/groups/api';
import { JoinCodeForm } from '@/features/groups/components/join-code-form';
import { addGroup } from '@/features/groups/store';
import { translate } from '@/lib/i18n';

// A scanned QR is a full URL like https://…/turso/sequential/K3F9QX, so the
// last path segment is the code.
function codeFromScan(raw: string): string {
  const segments = raw.split('?')[0].split('/').filter(Boolean);
  return (segments[segments.length - 1] ?? '').toUpperCase();
}

export function JoinScreen() {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();

  const join = async (raw: string) => {
    const candidate = raw.trim().toUpperCase();
    if (!candidate) {
      setError(translate('groups.code_required'));
      return;
    }
    setBusy(true);
    setError('');
    try {
      const group = await fetchGroup(candidate);
      addGroup(group);
      router.replace(`/group/${group.code}`);
    }
    catch (e) {
      setError((e as Error).message);
      setScanning(false);
    }
    finally {
      setBusy(false);
    }
  };

  if (scanning) {
    return (
      <View className="flex-1 bg-black">
        <CameraView
          style={styles.camera}
          barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
          onBarcodeScanned={({ data }) => {
            if (busy)
              return;
            join(codeFromScan(data));
          }}
        />
        <Pressable
          className="absolute bottom-12 self-center rounded-xl bg-chotdon-surface px-6 py-3"
          onPress={() => setScanning(false)}
        >
          <Text className="font-bold text-chotdon-text">{translate('groups.manual_entry')}</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <Screen className="px-7 pt-10">
      <Text className="text-xl font-extrabold text-chotdon-text">{translate('groups.join_title')}</Text>
      <Text className="mt-1 text-sm text-chotdon-muted">{translate('groups.join_subtitle')}</Text>

      <JoinCodeForm onSubmit={({ code }) => join(code)} error={error} busy={busy} />

      <Pressable
        className="mt-3 items-center rounded-xl border border-chotdon-border py-4"
        onPress={async () => {
          if (!permission?.granted) {
            const result = await requestPermission();
            if (!result.granted) {
              setError(translate('groups.camera_denied'));
              return;
            }
          }
          setScanning(true);
        }}
      >
        <Text className="text-base font-bold text-chotdon-muted">{translate('groups.scan_qr')}</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  camera: {
    flex: 1,
  },
});
