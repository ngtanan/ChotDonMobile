import type { Bid } from '@/lib/api/types';
import { Text, View } from 'react-native';
import { fmtDong } from '@/lib/format';

export function BidHistory({ bids }: { bids: Bid[] }) {
  return (
    <>
      <Text className="mt-6 text-base font-extrabold text-[#f2f4f6]">🔥 Lịch sử trả giá</Text>
      {bids.length === 0
        ? (
            <Text className="mt-2 text-sm text-[#5b6b7b]">Chưa có ai trả giá</Text>
          )
        : (
            bids.map(bid => (
              <View
                key={`${bid.at}-${bid.name}`}
                className="mt-2 flex-row justify-between rounded-xl bg-[#182029] px-4 py-3"
              >
                <Text className="text-sm text-[#f2f4f6]">{bid.name}</Text>
                <Text className="text-sm font-bold text-[#f4b23e]">{fmtDong(bid.amount)}</Text>
              </View>
            ))
          )}
    </>
  );
}
