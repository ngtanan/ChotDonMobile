import { fmtCountdown, fmtDong } from '@/lib/format';

describe('fmtDong', () => {
  it('groups thousands with dots and appends đ', () => {
    expect(fmtDong(14000000)).toBe('14.000.000đ');
  });

  it('handles values under 1000', () => {
    expect(fmtDong(500)).toBe('500đ');
  });

  it('handles exactly 1000', () => {
    expect(fmtDong(1000)).toBe('1.000đ');
  });

  it('treats zero, null, and undefined as 0đ', () => {
    expect(fmtDong(0)).toBe('0đ');
    expect(fmtDong(null as unknown as number)).toBe('0đ');
    expect(fmtDong(undefined as unknown as number)).toBe('0đ');
  });

  it('truncates fractional input', () => {
    expect(fmtDong(1500.7)).toBe('1.500đ');
  });
});

describe('fmtCountdown', () => {
  it('pads minutes and seconds', () => {
    expect(fmtCountdown(65000)).toBe('01:05');
  });

  it('renders long durations', () => {
    expect(fmtCountdown(600000)).toBe('10:00');
  });

  it('clamps negatives to zero', () => {
    expect(fmtCountdown(-5000)).toBe('00:00');
  });

  it('renders zero', () => {
    expect(fmtCountdown(0)).toBe('00:00');
  });
});
