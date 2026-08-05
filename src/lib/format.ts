// Deliberately not using toLocaleString('vi-VN'): Intl support in Hermes varies
// by version and platform, and prices that render differently on iOS and
// Android would be a real bug. This is deterministic everywhere.
export function fmtDong(n: number): string {
  const value = Math.trunc(Number(n) || 0);
  const sign = value < 0 ? '-' : '';
  const grouped = Math.abs(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${sign}${grouped}đ`;
}

export function fmtCountdown(msLeft: number): string {
  const left = Math.max(0, msLeft);
  const mm = Math.floor(left / 60000);
  const ss = Math.floor((left % 60000) / 1000);
  return `${mm < 10 ? '0' : ''}${mm}:${ss < 10 ? '0' : ''}${ss}`;
}
