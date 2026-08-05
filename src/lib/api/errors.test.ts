import { toUserFacingError } from '@/lib/api/errors';

describe('toUserFacingError', () => {
  it('surfaces the server message from a 400 business error', () => {
    const axiosError = {
      response: { status: 400, data: { ok: false, error: 'Giá phải cao hơn giá hiện tại!' } },
    };
    expect(toUserFacingError(axiosError).message).toBe('Giá phải cao hơn giá hiện tại!');
  });

  it('surfaces the server message from a 404', () => {
    const axiosError = {
      response: { status: 404, data: { ok: false, error: 'Nhóm không tồn tại' } },
    };
    expect(toUserFacingError(axiosError).message).toBe('Nhóm không tồn tại');
  });

  it('falls back to a connection message when there is no response', () => {
    expect(toUserFacingError({ request: {} }).message).toBe('Mất kết nối tới máy chủ');
  });

  it('falls back when the response body has no error field', () => {
    const axiosError = { response: { status: 500, data: {} } };
    expect(toUserFacingError(axiosError).message).toBe('Mất kết nối tới máy chủ');
  });

  it('passes an existing Error through unchanged', () => {
    const original = new Error('boom');
    expect(toUserFacingError(original)).toBe(original);
  });
});
