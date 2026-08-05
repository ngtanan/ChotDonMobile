import type { Item } from '@/lib/api/types';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { useCSSVariable } from 'uniwind';
import { fmtDong } from '@/lib/format';
import { translate } from '@/lib/i18n';

const QUICK_INCREMENTS = [10000, 50000, 100000];

type Props = {
  item: Item;
  onBid: (amount: number) => void;
  error?: string;
  busy?: boolean;
};

export function BidBar({ item, onBid, error, busy = false }: Props) {
  const [custom, setCustom] = useState('');
  const faint = useCSSVariable('--color-chotdon-faint') as string;

  if (item.status !== 'active')
    return null;

  const submitCustom = () => {
    const amount = Number(custom.replace(/\D/g, ''));
    if (amount > 0) {
      onBid(amount);
      setCustom('');
    }
  };

  return (
    <View className="mt-4">
      <View className="flex-row gap-2">
        {QUICK_INCREMENTS.map(inc => (
          <Pressable
            key={inc}
            className="flex-1 items-center rounded-xl bg-chotdon-bid py-3"
            disabled={busy}
            onPress={() => onBid(item.currentPrice + inc)}
          >
            <Text className="text-sm font-extrabold text-chotdon-bid-ink">
              +
              {fmtDong(inc)}
            </Text>
          </Pressable>
        ))}
      </View>

      <View className="mt-2 flex-row gap-2">
        <TextInput
          className="flex-1 rounded-xl border border-chotdon-border bg-chotdon-sunken px-4 py-3 text-chotdon-text"
          placeholder={translate('board.bid_placeholder')}
          placeholderTextColor={faint}
          keyboardType="number-pad"
          value={custom}
          onChangeText={setCustom}
          onSubmitEditing={submitCustom}
        />
        <Pressable
          className="items-center justify-center rounded-xl bg-chotdon-accent px-5"
          disabled={busy}
          onPress={submitCustom}
        >
          <Text className="font-extrabold text-chotdon-accent-ink">
            {translate('board.bid_submit')}
          </Text>
        </Pressable>
      </View>

      {error ? <Text className="mt-2 text-sm text-chotdon-danger">{error}</Text> : null}
    </View>
  );
}
