import { Link, router, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { useCSSVariable } from 'uniwind';
import { Screen } from '@/components/ui/screen';
import { useGroupState } from '@/features/board/api';
import { ParallelBoard } from '@/features/board/components/parallel-board';
import { SequentialBoard } from '@/features/board/components/sequential-board';
import { removeGroup } from '@/features/groups/store';
import { translate } from '@/lib/i18n';

export function BoardScreen() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const { data, isPending, isError, error, isPaused } = useGroupState({ variables: { code } });
  const accent = useCSSVariable('--color-chotdon-accent') as string;

  if (isPending) {
    return (
      <Screen className="items-center justify-center">
        <ActivityIndicator color={accent} />
      </Screen>
    );
  }

  if (isError && !data) {
    return (
      <Screen className="items-center justify-center px-8">
        <Text className="text-5xl">🔍</Text>
        <Text className="mt-3 text-center text-lg font-extrabold text-chotdon-text">
          {(error as Error).message}
        </Text>
        <Pressable
          className="mt-6 rounded-xl bg-chotdon-accent px-6 py-3"
          onPress={() => {
            removeGroup(code);
            router.replace('/');
          }}
        >
          <Text className="font-extrabold text-chotdon-accent-ink">
            {translate('board.remove_group')}
          </Text>
        </Pressable>
      </Screen>
    );
  }

  return (
    <Screen>
      {isPaused || isError
        ? (
            <View className="bg-chotdon-offline py-2">
              <Text className="text-center text-xs text-chotdon-offline-ink">
                {translate('board.offline_banner')}
              </Text>
            </View>
          )
        : null}

      <View className="flex-row items-center justify-between px-5 pt-4">
        <Text className="text-lg font-extrabold text-chotdon-text">{data.groupName}</Text>
        <Link href={`/group/${code}/post`} asChild>
          <Pressable className="rounded-xl bg-chotdon-accent px-4 py-2">
            <Text className="text-sm font-extrabold text-chotdon-accent-ink">
              {translate('board.post_cta')}
            </Text>
          </Pressable>
        </Link>
      </View>

      {data.mode === 'parallel'
        ? <ParallelBoard state={data} code={code} />
        : <SequentialBoard state={data} code={code} />}
    </Screen>
  );
}
