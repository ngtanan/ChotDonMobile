import type { GroupSummary } from '@/lib/api/types';
import { useCallback, useState } from 'react';
import { storage } from '@/lib/storage';

const KEY = 'chotdon.joinedGroups';

export function listGroups(): GroupSummary[] {
  const raw = storage.getString(KEY);
  if (!raw)
    return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  }
  catch {
    return []; // corrupt storage must never block the app
  }
}

function persist(groups: GroupSummary[]): void {
  storage.set(KEY, JSON.stringify(groups));
}

// Re-joining a group you already have updates its name/mode rather than
// creating a duplicate row, and moves it to the top.
export function addGroup(group: GroupSummary): void {
  const rest = listGroups().filter(g => g.code !== group.code);
  persist([group, ...rest]);
}

export function removeGroup(code: string): void {
  persist(listGroups().filter(g => g.code !== code));
}

export function useJoinedGroups() {
  const [groups, setGroups] = useState<GroupSummary[]>(() => listGroups());

  const refresh = useCallback(() => setGroups(listGroups()), []);

  const remove = useCallback((code: string) => {
    removeGroup(code);
    setGroups(listGroups());
  }, []);

  return { groups, refresh, remove };
}
