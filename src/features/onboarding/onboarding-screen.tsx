import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, TextInput } from 'react-native';
import { Screen } from '@/components/screen';
import { setDisplayName } from '@/lib/identity';

export function OnboardingScreen() {
  const [name, setName] = useState('');
  const trimmed = name.trim();

  const submit = () => {
    if (!trimmed)
      return;
    setDisplayName(trimmed);
    router.replace('/');
  };

  return (
    <Screen className="justify-center px-7">
      <Text className="text-5xl">🔨</Text>
      <Text className="mt-4 text-2xl font-extrabold text-[#f2f4f6]">Đấu Giá Sản Phẩm Cũ</Text>
      <Text className="mt-2 text-sm text-[#9aa7b4]">
        Nhập tên của bạn để mọi người biết ai đang trả giá.
      </Text>

      <TextInput
        className="mt-6 rounded-xl border border-[#2c3a48] bg-[#0c1116] px-4 py-3 text-[#f2f4f6]"
        placeholder="Tên của bạn"
        placeholderTextColor="#5b6b7b"
        value={name}
        onChangeText={setName}
        onSubmitEditing={submit}
        returnKeyType="done"
        autoFocus
      />

      <Pressable
        className={`mt-4 items-center rounded-xl py-4 ${trimmed ? 'bg-[#f4b23e]' : 'bg-[#2c3a48]'}`}
        onPress={submit}
        disabled={!trimmed}
      >
        <Text className="text-base font-extrabold text-[#1a1408]">Bắt đầu 🎉</Text>
      </Pressable>
    </Screen>
  );
}
