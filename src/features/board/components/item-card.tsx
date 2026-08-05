import type { Item } from '@/lib/api/types';
import { Image, Text, View } from 'react-native';
import { Countdown } from '@/features/board/components/countdown';
import { fmtDong } from '@/lib/format';
import { translate } from '@/lib/i18n';

type Props = {
  item: Item;
  compact?: boolean;
};

export function ItemCard({ item, compact = false }: Props) {
  return (
    <View className="overflow-hidden rounded-2xl border border-chotdon-border bg-chotdon-surface">
      {item.image
        ? (
            <Image
              source={{ uri: item.image }}
              className={compact ? 'h-32 w-full' : 'h-56 w-full'}
              resizeMode="cover"
            />
          )
        : (
            <View className={`${compact ? 'h-32' : 'h-56'} items-center justify-center bg-chotdon-sunken`}>
              <Text className="text-4xl">📦</Text>
            </View>
          )}

      <View className="p-4">
        <View className="flex-row items-start justify-between">
          <View className="flex-1 pr-3">
            <Text className="text-base font-extrabold text-chotdon-text">{item.name}</Text>
            <Text className="mt-1 text-xs text-chotdon-muted">
              {translate('board.seller_prefix')}
              {' '}
              {item.seller}
            </Text>
          </View>
          <Countdown
            endsAt={item.endsAt}
            status={item.status}
            className="text-xl font-black text-chotdon-accent"
          />
        </View>

        <View className="mt-3 rounded-xl bg-chotdon-sunken p-3">
          <Text className="text-xs text-chotdon-muted">{translate('board.current_price')}</Text>
          <Text className="text-xl font-black text-chotdon-accent">{fmtDong(item.currentPrice)}</Text>
          {item.topBidder
            ? (
                <Text className="mt-1 text-xs text-chotdon-success">
                  {translate('board.top_bidder_label')}
                  {' '}
                  {item.topBidder}
                </Text>
              )
            : (
                <Text className="mt-1 text-xs text-chotdon-faint">
                  {translate('board.no_bids')}
                </Text>
              )}
        </View>
      </View>
    </View>
  );
}
