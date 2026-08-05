import type { Item } from '@/lib/api/types';
import { Image, Text, View } from 'react-native';
import { Countdown } from '@/features/board/components/countdown';
import { fmtDong } from '@/lib/format';

type Props = {
  item: Item;
  compact?: boolean;
};

export function ItemCard({ item, compact = false }: Props) {
  return (
    <View className="overflow-hidden rounded-2xl border border-[#2c3a48] bg-[#182029]">
      {item.image
        ? (
            <Image
              source={{ uri: item.image }}
              className={compact ? 'h-32 w-full' : 'h-56 w-full'}
              resizeMode="cover"
            />
          )
        : (
            <View className={`${compact ? 'h-32' : 'h-56'} items-center justify-center bg-[#0c1116]`}>
              <Text className="text-4xl">📦</Text>
            </View>
          )}

      <View className="p-4">
        <View className="flex-row items-start justify-between">
          <View className="flex-1 pr-3">
            <Text className="text-base font-extrabold text-[#f2f4f6]">{item.name}</Text>
            <Text className="mt-1 text-xs text-[#9aa7b4]">
              Người bán:
              {' '}
              {item.seller}
            </Text>
          </View>
          <Countdown
            endsAt={item.endsAt}
            status={item.status}
            className="text-xl font-black text-[#f4b23e]"
          />
        </View>

        <View className="mt-3 rounded-xl bg-[#0c1116] p-3">
          <Text className="text-xs text-[#9aa7b4]">Giá hiện tại</Text>
          <Text className="text-xl font-black text-[#f4b23e]">{fmtDong(item.currentPrice)}</Text>
          {item.topBidder
            ? (
                <Text className="mt-1 text-xs text-[#6fd08c]">
                  Giữ giá:
                  {' '}
                  {item.topBidder}
                </Text>
              )
            : (
                <Text className="mt-1 text-xs text-[#5b6b7b]">Chưa có ai trả giá</Text>
              )}
        </View>
      </View>
    </View>
  );
}
