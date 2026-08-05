// The shared render wraps in BottomSheetModalProvider (the Options sheets need
// it) and NavigationContainer, which also supplies the safe-area context the
// Screen wrapper reads.
import { render, screen } from '@/lib/test-utils';
import { SettingsScreen } from './settings-screen';

describe('settingsScreen', () => {
  it('offers a language row and a theme row', () => {
    render(<SettingsScreen />);

    expect(screen.getByText('Ngôn ngữ')).toBeTruthy();
    expect(screen.getByText('Giao diện')).toBeTruthy();
  });

  it('offers exactly Vietnamese and English, never Arabic', () => {
    render(<SettingsScreen />);

    // Vietnamese appears twice — once as the row's current value and once as an
    // option — so match on all occurrences rather than a single one. Asserting
    // Arabic is absent guards against it being reintroduced along with its
    // untranslated placeholder file.
    expect(screen.getAllByText('Tiếng Việt').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Tiếng Anh').length).toBeGreaterThan(0);
    expect(screen.queryByText('Tiếng Ả Rập')).toBeNull();
  });
});
