import type { Item } from '@/lib/api/types';
import { Text, View } from 'react-native';
import { fmtDong } from '@/lib/format';

export function QueueList({ queue }: { queue: Item[] }) {
  return (
    <>
      <Text className="mt-6 text-base font-extrabold text-chotdon-text">
        {`📋 Hàng chờ (${queue.length})`}
      </Text>
      {queue.map(queued => (
        <View key={queued.id} className="mt-2 rounded-xl bg-chotdon-surface px-4 py-3">
          <Text className="text-sm text-chotdon-text">{queued.name}</Text>
          <Text className="mt-1 text-xs text-chotdon-muted">
            {queued.seller}
            {' · '}
            {fmtDong(queued.startPrice)}
          </Text>
        </View>
      ))}
    </>
  );
}
