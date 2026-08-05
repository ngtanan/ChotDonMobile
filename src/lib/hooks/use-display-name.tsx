import { useMMKVString } from 'react-native-mmkv';
import { NAME_KEY } from '@/lib/identity';
import { storage } from '@/lib/storage';

// Reactive read of the same MMKV key identity.ts writes. The name gate in
// (app)/_layout.tsx needs to re-render the moment onboarding stores a name;
// getDisplayName() alone is a plain read and would leave the gate stuck.
export function useDisplayName(): string {
  const [name] = useMMKVString(NAME_KEY, storage);
  return name ?? '';
}
