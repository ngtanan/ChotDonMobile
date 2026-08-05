import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Screen } from '@/components/screen';
import { fetchGroup } from '@/features/groups/api';
import { addGroup } from '@/features/groups/store';

// A scanned QR is a full URL like https://…/turso/sequential/K3F9QX, so the
// last path segment is the code.
function codeFromScan(raw: string): string {
  const segments = raw.split('?')[0].split('/').filter(Boolean);
  return (segments[segments.length - 1] ?? '').toUpperCase();
}

export function JoinScreen() {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();

  const join = async (raw: string) => {
    const candidate = raw.trim().toUpperCase();
    if (!candidate) {
      setError('Nhập mã nhóm');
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
          className="absolute bottom-12 self-center rounded-xl bg-[#182029] px-6 py-3"
          onPress={() => setScanning(false)}
        >
          <Text className="font-bold text-[#f2f4f6]">Nhập mã thủ công</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <Screen className="px-7 pt-10">
      <Text className="text-xl font-extrabold text-[#f2f4f6]">Tham gia nhóm</Text>
      <Text className="mt-1 text-sm text-[#9aa7b4]">Nhập mã 6 ký tự hoặc quét QR từ admin</Text>

      <TextInput
        className="mt-6 rounded-xl border border-[#2c3a48] bg-[#0c1116] px-4 py-3 text-lg font-bold tracking-[2px] text-[#f2f4f6]"
        placeholder="VD: K3F9QX"
        placeholderTextColor="#5b6b7b"
        value={code}
        onChangeText={setCode}
        onSubmitEditing={() => join(code)}
        autoCapitalize="characters"
        maxLength={6}
        autoFocus
      />

      {error ? <Text className="mt-3 text-sm text-[#ff7d6b]">{error}</Text> : null}

      <Pressable
        className="mt-4 items-center rounded-xl bg-[#f4b23e] py-4"
        onPress={() => join(code)}
        disabled={busy}
      >
        {busy
          ? <ActivityIndicator />
          : <Text className="text-base font-extrabold text-[#1a1408]">Tham gia →</Text>}
      </Pressable>

      <Pressable
        className="mt-3 items-center rounded-xl border border-[#2c3a48] py-4"
        onPress={async () => {
          if (!permission?.granted) {
            const result = await requestPermission();
            if (!result.granted) {
              setError('Cần quyền camera để quét mã');
              return;
            }
          }
          setScanning(true);
        }}
      >
        <Text className="text-base font-bold text-[#9aa7b4]">📷 Quét mã QR</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  camera: {
    flex: 1,
  },
});
