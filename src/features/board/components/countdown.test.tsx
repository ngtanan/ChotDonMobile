import { act, render, screen } from '@testing-library/react-native';
import { Countdown } from '@/features/board/components/countdown';

describe('countdown', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-08-04T00:00:00Z'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('renders the remaining time for an active auction', () => {
    render(<Countdown endsAt={Date.now() + 65000} status="active" />);
    expect(screen.getByText('01:05')).toBeTruthy();
  });

  it('ticks down as time passes', () => {
    render(<Countdown endsAt={Date.now() + 65000} status="active" />);
    act(() => {
      jest.advanceTimersByTime(5000);
    });
    expect(screen.getByText('01:00')).toBeTruthy();
  });

  it('shows the resolving state when the clock has passed but status is still active', () => {
    render(<Countdown endsAt={Date.now() - 1000} status="active" />);
    expect(screen.getByText('đang chốt…')).toBeTruthy();
  });

  it('shows a dash for a sold item', () => {
    render(<Countdown endsAt={Date.now() - 1000} status="sold" />);
    expect(screen.getByText('—')).toBeTruthy();
  });

  it('shows a dash for a canceled item', () => {
    render(<Countdown endsAt={null} status="canceled" />);
    expect(screen.getByText('—')).toBeTruthy();
  });

  it('shows placeholder dashes for a queued item with no end time', () => {
    render(<Countdown endsAt={null} status="queued" />);
    expect(screen.getByText('--:--')).toBeTruthy();
  });
});
