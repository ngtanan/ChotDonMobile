import type { Snapshot } from '@/features/board/detect-events';
import type { ParallelState } from '@/lib/api/types';
import { useQueryClient } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { useEffect, useRef, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { groupStateKey, usePlaceBid } from '@/features/board/api';
import { BidBar } from '@/features/board/components/bid-bar';
import { ItemCard } from '@/features/board/components/item-card';
import { detectEvents } from '@/features/board/detect-events';
import { translate } from '@/lib/i18n';
import { getDisplayName } from '@/lib/identity';

type Props = {
  state: ParallelState;
  code: string;
};

export function ParallelBoard({ state, code }: Props) {
  const queryClient = useQueryClient();
  const snapshotRef = useRef<Snapshot | null>(null);
  const [errorByItem, setErrorByItem] = useState<Record<number, string>>({});
  const placeBid = usePlaceBid();

  useEffect(() => {
    const { snapshot, bidEvent, endedEvent } = detectEvents(snapshotRef.current, state);
    snapshotRef.current = snapshot;

    if (bidEvent)
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (endedEvent)
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, [state]);

  const invalidate = () => queryClient.invalidateQueries({ queryKey: groupStateKey(code) });

  const onBid = (itemId: number, amount: number) => {
    setErrorByItem(prev => ({ ...prev, [itemId]: '' }));
    placeBid.mutate(
      { code, itemId, name: getDisplayName(), amount },
      {
        onSuccess: invalidate,
        onError: (error) => {
          setErrorByItem(prev => ({ ...prev, [itemId]: (error as Error).message }));
          invalidate();
        },
      },
    );
  };

  return (
    <FlatList
      className="flex-1 bg-chotdon-bg"
      contentContainerClassName="p-5 pb-16"
      data={state.items}
      keyExtractor={item => String(item.id)}
      ListEmptyComponent={(
        <View className="items-center pt-20">
          <Text className="text-5xl">🛋️</Text>
          <Text className="mt-3 text-lg font-extrabold text-chotdon-text">
            {translate('board.no_items')}
          </Text>
        </View>
      )}
      renderItem={({ item }) => (
        <View className="mb-5">
          <ItemCard item={item} compact />
          <BidBar
            item={item}
            onBid={amount => onBid(item.id, amount)}
            error={errorByItem[item.id]}
            busy={placeBid.isPending}
          />
        </View>
      )}
    />
  );
}
