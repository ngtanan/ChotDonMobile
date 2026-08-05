import type { OptionType } from '@/components/ui/select';
import type { Language } from '@/lib/i18n/resources';
import * as React from 'react';
import { useModal } from '@/components/ui/modal';
import { Options } from '@/components/ui/select';
import { translate, useSelectedLanguage } from '@/lib/i18n';
import { SettingsItem } from './settings-item';

export function LanguageItem() {
  const { language, setLanguage } = useSelectedLanguage();
  const modal = useModal();

  // Changing the language restarts the app: translate() is memoised and screens
  // call it during render without subscribing to i18next, so a restart is what
  // guarantees no stale copy is left on screen.
  const onSelect = React.useCallback(
    (option: OptionType) => {
      setLanguage(option.value as Language);
      modal.dismiss();
    },
    [setLanguage, modal],
  );

  const langs = React.useMemo(
    () => [
      { label: translate('settings.vietnamese'), value: 'vi' },
      { label: translate('settings.english'), value: 'en' },
    ],
    [],
  );

  // Nothing is persisted until the user picks one, but the app is still running
  // in Vietnamese by then (lib/i18n defaults `lng` to 'vi'), so fall back to it
  // rather than leaving the row's value blank on a fresh install.
  const selectedLanguage = React.useMemo(
    () => langs.find(lang => lang.value === (language ?? 'vi')),
    [language, langs],
  );

  return (
    <>
      <SettingsItem
        text="settings.language"
        value={selectedLanguage?.label}
        onPress={modal.present}
      />
      <Options
        ref={modal.ref}
        options={langs}
        onSelect={onSelect}
        value={selectedLanguage?.value}
      />
    </>
  );
}
