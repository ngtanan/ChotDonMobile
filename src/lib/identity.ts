import { randomUUID } from 'expo-crypto';
import { storage } from '@/lib/storage';

export const NAME_KEY = 'chotdon.displayName';
const DEVICE_KEY = 'chotdon.deviceKey';

export function getDisplayName(): string {
  return storage.getString(NAME_KEY) ?? '';
}

export function setDisplayName(name: string): void {
  storage.set(NAME_KEY, name.trim());
}

// Sent as ownerToken when posting an item, and again when stopping or
// cancelling it. Generated once and never rotated — the API authorizes by
// exact match, so losing it means losing control of your own items.
export function getDeviceKey(): string {
  const existing = storage.getString(DEVICE_KEY);
  if (existing)
    return existing;

  const created = randomUUID();
  storage.set(DEVICE_KEY, created);
  return created;
}
