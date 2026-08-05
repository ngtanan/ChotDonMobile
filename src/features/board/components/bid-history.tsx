import type { Bid } from '@/lib/api/types';
import { Text, View } from 'react-native';
import { fmtDong } from '@/lib/format';
import { translate } from '@/lib/i18n';

export function BidHistory({ bids }: { bids: Bid[] }) {
  return (
    <>
      <Text className="mt-6 text-base font-extrabold text-chotdon-text">
        {translate('board.bid_history')}
      </Text>
      {bids.length === 0
        ? (
            <Text className="mt-2 text-sm text-chotdon-faint">
              {translate('board.no_bids')}
            </Text>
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
