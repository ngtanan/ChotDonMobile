import type { Bid, GroupState, Item, ItemStatus } from '@/lib/api/types';

export type ItemSnapshot = {
  status: ItemStatus;
  latestBidAt: number; // 0 when the item has no bids
  currentPrice: number;
};

export type Snapshot = Map<number, ItemSnapshot>;

export type BidEvent = {
  itemId: number;
  item: Item;
  bid: Bid;
  previousPrice: number;
};

export type EndedEvent = {
  itemId: number;
  item: Item;
};

export type DetectResult = {
  snapshot: Snapshot;
  bidEvent: BidEvent | null;
  endedEvent: EndedEvent | null;
};

function itemsOf(state: GroupState): Item[] {
  if (state.mode === 'parallel')
    return state.items ?? [];
  return state.current ? [state.current] : [];
}

// The API has no push channel, so edge-triggered events are reconstructed by
// comparing consecutive level-triggered polls.
//
// New bids are detected by the newest bid's timestamp, NOT by bid count: the
// API caps `bids` at the 30 most recent, so a count-based check goes
// permanently silent on any item that reaches 30 bids.
export function detectEvents(prev: Snapshot | null, next: GroupState): DetectResult {
  const snapshot: Snapshot = new Map();
  let bidEvent: BidEvent | null = null;
  let endedEvent: EndedEvent | null = null;

  for (const item of itemsOf(next)) {
    const newestBid: Bid | undefined = item.bids?.[0];
    const latestBidAt = newestBid?.at ?? 0;
    const before = prev?.get(item.id);

    if (before) {
      if (newestBid && latestBidAt > before.latestBidAt) {
        bidEvent = {
          itemId: item.id,
          item,
          bid: newestBid,
          previousPrice: before.currentPrice,
        };
      }
      if (before.status === 'active' && (item.status === 'sold' || item.status === 'canceled')) {
        endedEvent = { itemId: item.id, item };
      }
    }

    snapshot.set(item.id, { status: item.status, latestBidAt, currentPrice: item.currentPrice });
  }

  return { snapshot, bidEvent, endedEvent };
}
