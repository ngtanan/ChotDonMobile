import { Link, router, useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { useCSSVariable } from 'uniwind';
import { Settings } from '@/components/ui/icons';
import { Screen } from '@/components/ui/screen';
import { translate } from '@/lib/i18n';
import { useJoinedGroups } from './store';

export function GroupsListScreen() {
  const { groups, refresh, remove } = useJoinedGroups();
  const muted = useCSSVariable('--color-chotdon-muted') as string;

  // Re-read after returning from the join screen.
  useFocusEffect(useCallback(() => refresh(), [refresh]));

  return (
    <Screen className="px-5 pt-6">
      <View className="flex-row items-center justify-between">
        <Text className="text-2xl font-extrabold text-chotdon-text">{translate('groups.title')}</Text>
        <Link href="/settings" asChild>
          <Pressable
            className="rounded-xl border border-chotdon-border p-2"
            accessibilityLabel={translate('settings.title')}
          >
            <Settings color={muted} />
          </Pressable>
        </Link>
      </View>

      <FlatList
        data={groups}
        keyExtractor={g => g.code}
        contentContainerClassName="pt-4"
        ListEmptyComponent={(
          <View className="items-center pt-20">
            <Text className="text-4xl">🛋️</Text>
            <Text className="mt-3 text-base font-bold text-chotdon-text">
              {translate('groups.empty_title')}
            </Text>
            <Text className="mt-1 text-sm text-chotdon-muted">
              {translate('groups.empty_hint')}
            </Text>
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
              {item.mode === 'parallel'
                ? translate('groups.mode_parallel')
                : translate('groups.mode_sequential')}
            </Text>
          </Pressable>
        )}
      />

      <Link href="/join" asChild>
        <Pressable className="mb-2 items-center rounded-xl bg-chotdon-accent py-4">
          <Text className="text-base font-extrabold text-chotdon-accent-ink">
            {translate('groups.join_cta')}
          </Text>
        </Pressable>
      </Link>
    </Screen>
  );
}
