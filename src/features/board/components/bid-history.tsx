import type { Bid } from '@/lib/api/types';
import { Text, View } from 'react-native';
import { fmtDong } from '@/lib/format';

export function BidHistory({ bids }: { bids: Bid[] }) {
  return (
    <>
      <Text className="mt-6 text-base font-extrabold text-chotdon-text">🔥 Lịch sử trả giá</Text>
      {bids.length === 0
        ? (
            <Text className="mt-2 text-sm text-chotdon-faint">Chưa có ai trả giá</Text>
          )
        : (
            bids.map(bid => (
              <View
                key={`${bid.at}-${bid.name}`}
                className="mt-2 flex-row justify-between rounded-xl bg-chotdon-surface px-4 py-3"
              >
                <Text className="text-sm text-chotdon-text">{bid.name}</Text>
                <Text className="text-sm font-bold text-chotdon-accent">{fmtDong(bid.amount)}</Text>
              </View>
            ))
          )}
    </>
  );
}
