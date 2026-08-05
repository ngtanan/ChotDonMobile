import type { Snapshot } from '@/features/board/detect-events';
import type { SequentialState } from '@/lib/api/types';
import { useQueryClient } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { useEffect, useRef, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { groupStateKey, usePlaceBid } from '@/features/board/api';
import { BidBar } from '@/features/board/components/bid-bar';
import { BidHistory } from '@/features/board/components/bid-history';
import { ItemCard } from '@/features/board/components/item-card';
import { OwnerControls } from '@/features/board/components/owner-controls';
import { QueueList } from '@/features/board/components/queue-list';
import { detectEvents } from '@/features/board/detect-events';
import { translate } from '@/lib/i18n';
import { getDeviceKey, getDisplayName } from '@/lib/identity';

type Props = {
  state: SequentialState;
  code: string;
};

export function SequentialBoard({ state, code }: Props) {
  const queryClient = useQueryClient();
  const snapshotRef = useRef<Snapshot | null>(null);
  const [bidError, setBidError] = useState('');

  const placeBid = usePlaceBid();

  const current = state.current;
  const deviceKey = getDeviceKey();
  // Mirrors the server's rule (api.md): a legacy item with no recorded
  // ownerToken is manageable by anyone, otherwise the token must match.
  const isOwner = !!current && (!current.ownerToken || current.ownerToken === deviceKey);

  // Reconstruct edge-triggered events from the polled snapshot.
  useEffect(() => {
    const { snapshot, bidEvent, endedEvent } = detectEvents(snapshotRef.current, state);
    snapshotRef.current = snapshot;

    if (bidEvent)
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (endedEvent)
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, [state]);

  const invalidate = () => queryClient.invalidateQueries({ queryKey: groupStateKey(code) });

  const onBid = (amount: number) => {
    if (!current)
      return;
    setBidError('');
    placeBid.mutate(
      { code, itemId: current.id, name: getDisplayName(), amount },
      {
        onSuccess: invalidate,
        onError: (error) => {
          setBidError((error as Error).message);
          invalidate(); // the auction moved — resync immediately
        },
      },
    );
  };

  if (!current) {
    return (
      <View className="flex-1 items-center justify-center bg-chotdon-bg px-8">
        <Text className="text-5xl">🛋️</Text>
        <Text className="mt-3 text-lg font-extrabold text-chotdon-text">
          {translate('board.no_session_title')}
        </Text>
        <Text className="mt-1 text-center text-sm text-chotdon-muted">
          {translate('board.no_session_hint')}
        </Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-chotdon-bg" contentContainerClassName="p-5 pb-16">
      <ItemCard item={current} />

      <BidBar item={current} onBid={onBid} error={bidError} busy={placeBid.isPending} />

      {isOwner && current.status === 'active'
        ? (
            <OwnerControls
              code={code}
              itemId={current.id}
              deviceKey={deviceKey}
              onDone={invalidate}
            />
          )
        : null}

      <BidHistory bids={current.bids} />

      <QueueList queue={state.queue} />
    </ScrollView>
  );
}
