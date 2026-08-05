import { fireEvent } from '@testing-library/react-native';
import { renderRouter, screen } from 'expo-router/testing-library';
import { Text } from 'react-native';
import { GroupsListScreen } from '@/features/groups/groups-list-screen';

describe('groupsListScreen', () => {
  it('navigates to /join when the join button is pressed', () => {
    renderRouter(
      {
        index: () => <GroupsListScreen />,
        join: () => <Text>JOIN SCREEN</Text>,
      },
      { initialUrl: '/' },
    );

    expect(screen).toHavePathname('/');

    fireEvent.press(screen.getByText('+ Tham gia nhóm'));

    expect(screen).toHavePathname('/join');
  });
});
