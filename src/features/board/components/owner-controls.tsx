import { Pressable, Text, View } from 'react-native';
import { useCancelItem, useStopItem } from '@/features/board/api';
import { confirmDestructive } from '@/features/board/components/confirm-destructive';

type Props = {
  code: string;
  itemId: number;
  deviceKey: string;
  onDone: () => void;
};

export function OwnerControls({ code, itemId, deviceKey, onDone }: Props) {
  const stopItem = useStopItem();
  const cancelItem = useCancelItem();

  return (
    <View className="mt-3 flex-row gap-2">
      <Pressable
        className="flex-1 items-center rounded-xl border border-chotdon-border py-3"
        onPress={() =>
          confirmDestructive('Chốt phiên ngay?', () =>
            stopItem.mutate({ code, itemId, ownerToken: deviceKey }, { onSuccess: onDone }))}
      >
        <Text className="font-bold text-chotdon-muted">⏹ Chốt ngay</Text>
      </Pressable>
      <Pressable
        className="flex-1 items-center rounded-xl border border-chotdon-border py-3"
        onPress={() =>
          confirmDestructive('Huỷ phiên này?', () =>
            cancelItem.mutate({ code, itemId, ownerToken: deviceKey }, { onSuccess: onDone }))}
      >
        <Text className="font-bold text-chotdon-danger">✖ Huỷ</Text>
      </Pressable>
    </View>
  );
}
