import type { TxKeyPath } from '@/lib/i18n';
import * as React from 'react';
import { Text, View } from 'react-native';
import { translate } from '@/lib/i18n';

type Props = {
  children: React.ReactNode;
  title?: TxKeyPath;
};

export function SettingsContainer({ children, title }: Props) {
  return (
    <>
      {title
        ? (
            <Text className="pt-4 pb-2 text-lg text-chotdon-muted">
              {translate(title)}
            </Text>
          )
        : null}
      <View className="overflow-hidden rounded-xl border border-chotdon-border bg-chotdon-surface">
        {children}
      </View>
    </>
  );
}
