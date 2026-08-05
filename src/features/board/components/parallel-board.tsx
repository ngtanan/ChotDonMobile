import type { ParallelState } from '@/lib/api/types';
import { Text, View } from 'react-native';

export function ParallelBoard({ state }: { state: ParallelState; code: string }) {
  return (
    <View className="flex-1 items-center justify-center">
      <Text className="text-[#9aa7b4]">
        {state.items.length}
        {' sản phẩm'}
      </Text>
    </View>
  );
}
