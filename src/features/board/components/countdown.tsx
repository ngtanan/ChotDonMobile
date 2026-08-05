import type { ItemStatus } from '@/lib/api/types';
import { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { fmtCountdown } from '@/lib/format';
import { translate } from '@/lib/i18n';

type Props = {
  endsAt: number | null;
  status: ItemStatus;
  className?: string;
};

// Owns its own interval so the per-second tick re-renders this leaf alone
// rather than the whole board.
export function Countdown({ endsAt, status, className }: Props) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (status !== 'active')
      return;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [status]);

  if (status === 'sold' || status === 'canceled') {
    return <Text className={className}>—</Text>;
  }

  if (endsAt === null) {
    return <Text className={className}>--:--</Text>;
  }

  const left = endsAt - now;

  // The server resolves auctions lazily, inside GET /state. Between the local
  // clock hitting zero and the next poll returning, the item is still "active"
  // — so say it is resolving rather than guessing sold or canceled.
  if (left <= 0) {
    return <Text className={className}>{translate('board.resolving')}</Text>;
  }

  return <Text className={className}>{fmtCountdown(left)}</Text>;
}
