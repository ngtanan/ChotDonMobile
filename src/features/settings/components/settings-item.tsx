import type { TxKeyPath } from '@/lib/i18n';
import * as React from 'react';
import { Pressable, Text, View } from 'react-native';
import { ArrowRight } from '@/components/ui/icons';
import { translate } from '@/lib/i18n';

type ItemProps = {
  text: TxKeyPath;
  value?: string;
  onPress?: () => void;
  icon?: React.ReactNode;
};

export function SettingsItem({ text, value, icon, onPress }: ItemProps) {
  const isPressable = onPress !== undefined;

  return (
    <Pressable
      onPress={onPress}
      pointerEvents={isPressable ? 'auto' : 'none'}
      className="flex-row items-center justify-between px-4 py-3"
    >
      <View className="flex-row items-center">
        {icon ? <View className="pr-2">{icon}</View> : null}
        <Text className="text-base text-chotdon-text">{translate(text)}</Text>
      </View>
      <View className="flex-row items-center">
        <Text className="text-sm text-chotdon-muted">{value}</Text>
        {isPressable
          ? (
              <View className="pl-2">
                <ArrowRight />
              </View>
            )
          : null}
      </View>
    </Pressable>
  );
}
