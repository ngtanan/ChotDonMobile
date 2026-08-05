// The ChotDon API returns HTTP 400/404 for ordinary business errors, with the
// user-facing Vietnamese message in {ok:false,error}. Axios rejects on 4xx, so
// without this every validation failure would read "Request failed with status
// code 400" instead of "Giá phải cao hơn giá hiện tại!".
import { translate } from '@/lib/i18n';

function fallback(): string {
  return translate('errors.connection');
}

type MaybeAxiosError = {
  response?: { status?: number; data?: { ok?: boolean; error?: string } };
};

export function toUserFacingError(error: unknown): Error {
  if (error instanceof Error)
    return error;

  const serverMessage = (error as MaybeAxiosError)?.response?.data?.error;
  return new Error(serverMessage || fallback());
}
