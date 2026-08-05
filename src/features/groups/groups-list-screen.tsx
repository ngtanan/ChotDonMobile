import { Link, router, useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { Screen } from '@/components/ui/screen';
import { useJoinedGroups } from '@/features/groups/store';

export function GroupsListScreen() {
  const { groups, refresh, remove } = useJoinedGroups();

  // Re-read after returning from the join screen.
  useFocusEffect(useCallback(() => refresh(), [refresh]));

  return (
    <Screen className="px-5 pt-6">
      <Text className="text-2xl font-extrabold text-chotdon-text">Nhóm của bạn</Text>

      <FlatList
        data={groups}
        keyExtractor={g => g.code}
        contentContainerClassName="pt-4"
        ListEmptyComponent={(
          <View className="items-center pt-20">
            <Text className="text-4xl">🛋️</Text>
            <Text className="mt-3 text-base font-bold text-chotdon-text">Chưa tham gia nhóm nào</Text>
            <Text className="mt-1 text-sm text-chotdon-muted">Nhấn “Tham gia nhóm” để bắt đầu</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <Pressable
            className="mb-3 rounded-2xl border border-chotdon-border bg-chotdon-surface p-4"
            onPress={() => router.push(`/group/${item.code}`)}
            onLongPress={() => remove(item.code)}
          >
            <Text className="text-base font-extrabold text-chotdon-text">{item.name}</Text>
            <Text className="mt-1 text-xs text-chotdon-muted">
              {item.code}
              {' · '}
              {item.mode === 'parallel' ? 'Song song' : 'Tuần tự'}
            </Text>
          </Pressable>
        )}
      />

      <Link href="/join" asChild>
        <Pressable className="mb-2 items-center rounded-xl bg-chotdon-accent py-4">
          <Text className="text-base font-extrabold text-chotdon-accent-ink">+ Tham gia nhóm</Text>
        </Pressable>
      </Link>
    </Screen>
  );
}
