import type { Item } from '@/lib/api/types';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { fmtDong } from '@/lib/format';

const QUICK_INCREMENTS = [10000, 50000, 100000];

type Props = {
  item: Item;
  onBid: (amount: number) => void;
  error?: string;
  busy?: boolean;
};

export function BidBar({ item, onBid, error, busy = false }: Props) {
  const [custom, setCustom] = useState('');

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
            className="flex-1 items-center rounded-xl bg-[#1f6f43] py-3"
            disabled={busy}
            onPress={() => onBid(item.currentPrice + inc)}
          >
            <Text className="text-sm font-extrabold text-[#eafff2]">
              +
              {fmtDong(inc)}
            </Text>
          </Pressable>
        ))}
      </View>

      <View className="mt-2 flex-row gap-2">
        <TextInput
          className="flex-1 rounded-xl border border-[#2c3a48] bg-[#0c1116] px-4 py-3 text-[#f2f4f6]"
          placeholder="Nhập giá của bạn"
          placeholderTextColor="#5b6b7b"
          keyboardType="number-pad"
          value={custom}
          onChangeText={setCustom}
          onSubmitEditing={submitCustom}
        />
        <Pressable
          className="items-center justify-center rounded-xl bg-[#f4b23e] px-5"
          disabled={busy}
          onPress={submitCustom}
        >
          <Text className="font-extrabold text-[#1a1408]">Trả giá</Text>
        </Pressable>
      </View>

      {error ? <Text className="mt-2 text-sm text-[#ff7d6b]">{error}</Text> : null}
    </View>
  );
}
