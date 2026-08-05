import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, TextInput } from 'react-native';
import { useCSSVariable } from 'uniwind';
import { Screen } from '@/components/ui/screen';
import { setDisplayName } from '@/lib/identity';

export function OnboardingScreen() {
  const [name, setName] = useState('');
  const trimmed = name.trim();
  const faint = useCSSVariable('--color-chotdon-faint') as string;

  const submit = () => {
    if (!trimmed)
      return;
    setDisplayName(trimmed);
    router.replace('/');
  };

  return (
    <Screen className="justify-center px-7">
      <Text className="text-5xl">🔨</Text>
      <Text className="mt-4 text-2xl font-extrabold text-chotdon-text">Đấu Giá Sản Phẩm Cũ</Text>
      <Text className="mt-2 text-sm text-chotdon-muted">
        Nhập tên của bạn để mọi người biết ai đang trả giá.
      </Text>

      <TextInput
        className="mt-6 rounded-xl border border-chotdon-border bg-chotdon-sunken px-4 py-3 text-chotdon-text"
        placeholder="Tên của bạn"
        placeholderTextColor={faint}
        value={name}
        onChangeText={setName}
        onSubmitEditing={submit}
        returnKeyType="done"
        autoFocus
      />

      <Pressable
        className={`mt-4 items-center rounded-xl py-4 ${trimmed ? 'bg-chotdon-accent' : 'bg-chotdon-border'}`}
        onPress={submit}
        disabled={!trimmed}
      >
        <Text className="text-base font-extrabold text-chotdon-accent-ink">Bắt đầu 🎉</Text>
      </Pressable>
    </Screen>
  );
}
