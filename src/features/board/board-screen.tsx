import { Link, router, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { useGroupState } from '@/features/board/api';
import { ParallelBoard } from '@/features/board/components/parallel-board';
import { SequentialBoard } from '@/features/board/components/sequential-board';
import { removeGroup } from '@/features/groups/store';

export function BoardScreen() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const { data, isPending, isError, error, isPaused } = useGroupState({ variables: { code } });

  if (isPending) {
    return (
      <View className="flex-1 items-center justify-center bg-[#101418]">
        <ActivityIndicator color="#f4b23e" />
      </View>
    );
  }

  if (isError && !data) {
    return (
      <View className="flex-1 items-center justify-center bg-[#101418] px-8">
        <Text className="text-5xl">🔍</Text>
        <Text className="mt-3 text-center text-lg font-extrabold text-[#f2f4f6]">
          {(error as Error).message}
        </Text>
        <Pressable
          className="mt-6 rounded-xl bg-[#f4b23e] px-6 py-3"
          onPress={() => {
            removeGroup(code);
            router.replace('/');
          }}
        >
          <Text className="font-extrabold text-[#1a1408]">Xoá nhóm này</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#101418]">
      {isPaused || isError
        ? (
            <View className="bg-[#3a1f1c] py-2">
              <Text className="text-center text-xs text-[#ffb3a6]">
                Mất kết nối — đang hiển thị dữ liệu cũ
              </Text>
            </View>
          )
        : null}

      <View className="flex-row items-center justify-between px-5 pt-4">
        <Text className="text-lg font-extrabold text-[#f2f4f6]">{data.groupName}</Text>
        <Link href={`/group/${code}/post`} asChild>
          <Pressable className="rounded-xl bg-[#f4b23e] px-4 py-2">
            <Text className="text-sm font-extrabold text-[#1a1408]">+ Đăng</Text>
          </Pressable>
        </Link>
      </View>

      {data.mode === 'parallel'
        ? <ParallelBoard state={data} code={code} />
        : <SequentialBoard state={data} code={code} />}
    </View>
  );
}
