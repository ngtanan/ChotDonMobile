import type { PostItemFormValues } from '@/features/board/components/post-item-form';
import { useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Screen } from '@/components/ui/screen';
import { groupStateKey, useAddItem } from '@/features/board/api';
import { PostItemForm } from '@/features/board/components/post-item-form';
import { translate } from '@/lib/i18n';
import { getDeviceKey, getDisplayName } from '@/lib/identity';

export function PostItemScreen() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const queryClient = useQueryClient();
  const addItem = useAddItem();
  const [error, setError] = useState('');

  const submit = (values: PostItemFormValues) => {
    setError('');
    addItem.mutate(
      {
        code,
        name: values.name.trim(),
        seller: values.seller.trim(),
        image: values.image.trim(),
        startPrice: Number(values.startPrice.replace(/\D/g, '')) || 10000,
        minutes: Number(values.minutes) || 5,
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
        <Text className="text-xl font-extrabold text-chotdon-text">{translate('board.post_title')}</Text>

        <PostItemForm
          defaultSeller={getDisplayName()}
          onSubmit={submit}
          error={error}
          busy={addItem.isPending}
        />

        <View className="mt-4">
          <Text className="text-xs text-chotdon-faint">
            {translate('board.ownership_note')}
          </Text>
        </View>
      </ScrollView>
    </Screen>
  );
}
