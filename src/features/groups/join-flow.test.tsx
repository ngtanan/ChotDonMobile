import { fireEvent } from '@testing-library/react-native';
import { renderRouter, screen } from 'expo-router/testing-library';

// The (app) layout gate reads the display name reactively; pretend onboarding
// already stored one so the gate lets us through to the group list.
jest.mock('react-native-mmkv', () => ({
  useMMKVString: jest.fn(() => ['Vũ', jest.fn()]),
  useMMKVNumber: jest.fn(() => [undefined, jest.fn()]),
  useMMKVBoolean: jest.fn(() => [false, jest.fn()]),
  useMMKVObject: jest.fn(() => [undefined, jest.fn()]),
  createMMKV: jest.fn(() => ({
    set: jest.fn(),
    getString: jest.fn(() => undefined),
    getNumber: jest.fn(),
    getBoolean: jest.fn(),
    delete: jest.fn(),
    remove: jest.fn(),
    clearAll: jest.fn(),
    getAllKeys: jest.fn(() => []),
  })),
}));

describe('join flow through the real route tree', () => {
  it('renders the join screen after pressing the join button', () => {
    renderRouter(
      {
        '(app)/_layout': require('@/app/(app)/_layout').default,
        '(app)/index': require('@/app/(app)/index').default,
        '(app)/join': require('@/app/(app)/join').default,
      },
      { initialUrl: '/' },
    );

    expect(screen).toHavePathname('/');

    fireEvent.press(screen.getByText('+ Tham gia nhóm'));

    expect(screen).toHavePathname('/join');
    // The join screen's own heading must actually be on screen.
    expect(screen.getByText('Tham gia nhóm')).toBeTruthy();
  });
});
