import { fireEvent } from '@testing-library/react-native';
import { renderRouter, screen } from 'expo-router/testing-library';
import { Text } from 'react-native';
import { GroupsListScreen } from './groups-list-screen';

function renderList() {
  renderRouter(
    {
      index: () => <GroupsListScreen />,
      join: () => <Text>JOIN SCREEN</Text>,
      settings: () => <Text>SETTINGS SCREEN</Text>,
    },
    { initialUrl: '/' },
  );
}

describe('groupsListScreen', () => {
  it('navigates to /join when the join button is pressed', () => {
    renderList();

    expect(screen).toHavePathname('/');

    fireEvent.press(screen.getByText('+ Tham gia nhóm'));

    expect(screen).toHavePathname('/join');
  });

  it('navigates to /settings when the gear is pressed', () => {
    renderList();

    fireEvent.press(screen.getByLabelText('Cài đặt'));

    expect(screen).toHavePathname('/settings');
  });
});
