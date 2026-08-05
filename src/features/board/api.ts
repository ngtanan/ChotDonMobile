import type { Bid, GroupState, Item } from '@/lib/api/types';
import { createMutation, createQuery } from 'react-query-kit';
import { client } from '@/lib/api';

export function groupStateKey(code: string): unknown[] {
  return ['group-state', { code }];
}

export const useGroupState = createQuery<GroupState, { code: string }>({
  queryKey: ['group-state'],
  fetcher: ({ code }) => client.get(`/api/groups/${code}/state`).then(r => r.data),
  refetchInterval: 1500,
  // focusManager (app-state-focus.ts) suspends this while backgrounded.
  refetchIntervalInBackground: false,
});

export const usePlaceBid = createMutation<
  { item: Item; bid: Bid; previousPrice: number },
  { code: string; itemId: number; name: string; amount: number }
>({
  mutationFn: ({ code, itemId, name, amount }) =>
    client.post(`/api/groups/${code}/items/${itemId}/bids`, { name, amount }).then(r => r.data),
});

export const useAddItem = createMutation<
  Record<string, never>,
  {
    code: string;
    name: string;
    seller: string;
    image: string;
    startPrice: number;
    minutes: number;
    ownerToken: string;
  }
>({
  mutationFn: ({ code, ...body }) =>
    client.post(`/api/groups/${code}/items`, body).then(r => r.data),
});

export const useStopItem = createMutation<
  Record<string, never>,
  { code: string; itemId: number; ownerToken: string }
>({
  mutationFn: ({ code, itemId, ownerToken }) =>
    client.post(`/api/groups/${code}/items/${itemId}/stop`, { ownerToken }).then(r => r.data),
});

export const useCancelItem = createMutation<
  Record<string, never>,
  { code: string; itemId: number; ownerToken: string }
>({
  mutationFn: ({ code, itemId, ownerToken }) =>
    client.post(`/api/groups/${code}/items/${itemId}/cancel`, { ownerToken }).then(r => r.data),
});
