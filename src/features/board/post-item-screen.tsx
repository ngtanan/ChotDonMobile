import { useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useCSSVariable } from 'uniwind';
import { Screen } from '@/components/ui/screen';
import { groupStateKey, useAddItem } from '@/features/board/api';
import { getDeviceKey, getDisplayName } from '@/lib/identity';

const FIELD = 'mt-3 rounded-xl border border-chotdon-border bg-chotdon-sunken px-4 py-3 text-chotdon-text';

export function PostItemScreen() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const queryClient = useQueryClient();
  const addItem = useAddItem();

  const [name, setName] = useState('');
  const [seller, setSeller] = useState(() => getDisplayName());
  const [image, setImage] = useState('');
  const [startPrice, setStartPrice] = useState('');
  const [minutes, setMinutes] = useState('5');
  const [error, setError] = useState('');
  const faint = useCSSVariable('--color-chotdon-faint') as string;

  const submit = () => {
    if (!name.trim()) {
      setError('Tên sản phẩm không được để trống');
      return;
    }
    setError('');
    addItem.mutate(
      {
        code,
        name: name.trim(),
        seller: seller.trim(),
        image: image.trim(),
        startPrice: Number(startPrice.replace(/\D/g, '')) || 10000,
        minutes: Number(minutes) || 5,
        ownerToken: getDeviceKey(),
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: groupStateKey(code) });
          router.back();
        },
        onError: e => setError((e as Error).message),
      },
    );
  };

  return (
    <Screen>
      <ScrollView className="flex-1" contentContainerClassName="p-6 pb-8">
        <Text className="text-xl font-extrabold text-chotdon-text">Đăng sản phẩm đấu giá</Text>

        <TextInput
          className={FIELD}
          placeholder="Tên sản phẩm"
          placeholderTextColor={faint}
          value={name}
          onChangeText={setName}
        />
        <TextInput
          className={FIELD}
          placeholder="Người bán"
          placeholderTextColor={faint}
          value={seller}
          onChangeText={setSeller}
        />
        <TextInput
          className={FIELD}
          placeholder="Link ảnh (URL)"
          placeholderTextColor={faint}
          value={image}
          onChangeText={setImage}
          autoCapitalize="none"
          keyboardType="url"
        />
        <TextInput
          className={FIELD}
          placeholder="Giá khởi điểm (VNĐ)"
          placeholderTextColor={faint}
          value={startPrice}
          onChangeText={setStartPrice}
          keyboardType="number-pad"
        />
        <TextInput
          className={FIELD}
          placeholder="Thời gian (phút)"
          placeholderTextColor={faint}
          value={minutes}
          onChangeText={setMinutes}
          keyboardType="number-pad"
        />

        {error ? <Text className="mt-3 text-sm text-chotdon-danger">{error}</Text> : null}

        <Pressable
          className="mt-5 items-center rounded-xl bg-chotdon-accent py-4"
          onPress={submit}
          disabled={addItem.isPending}
        >
          {addItem.isPending
            ? <ActivityIndicator />
            : <Text className="text-base font-extrabold text-chotdon-accent-ink">Đăng sản phẩm 🎉</Text>}
        </Pressable>

        <View className="mt-4">
          <Text className="text-xs text-chotdon-faint">
            Sản phẩm bạn đăng từ điện thoại chỉ có thể chốt hoặc huỷ từ chính điện thoại này.
          </Text>
        </View>
      </ScrollView>
    </Screen>
  );
}
