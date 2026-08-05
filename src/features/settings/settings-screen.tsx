import { ScrollView, Text } from 'react-native';
import { Screen } from '@/components/ui/screen';
import { translate } from '@/lib/i18n';
import { LanguageItem } from './components/language-item';
import { SettingsContainer } from './components/settings-container';
import { ThemeItem } from './components/theme-item';

export function SettingsScreen() {
  return (
    <Screen className="px-5 pt-6">
      <Text className="text-2xl font-extrabold text-chotdon-text">
        {translate('settings.title')}
      </Text>

      <ScrollView className="flex-1" contentContainerClassName="pb-8">
        <SettingsContainer title="settings.generale">
          <LanguageItem />
          <ThemeItem />
        </SettingsContainer>
      </ScrollView>
    </Screen>
  );
}
