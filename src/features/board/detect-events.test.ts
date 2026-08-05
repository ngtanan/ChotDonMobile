import type { GroupState, Item } from '@/lib/api/types';
import { detectEvents } from '@/features/board/detect-events';

function makeItem(overrides: Partial<Item> = {}): Item {
  return {
    id: 1,
    groupId: 1,
    name: 'Apple Watch',
    seller: 'Hoà Tiến',
    image: '',
    startPrice: 10000,
    minutes: 5,
    currentPrice: 10000,
    topBidder: null,
    status: 'active',
    endsAt: 1785724052071,
    position: null,
    ownerToken: null,
    createdAt: 1785723752071,
    resolvedAt: null,
    bids: [],
    ...overrides,
  };
}

function sequential(current: Item | null): GroupState {
  return { mode: 'sequential', groupId: 1, groupName: 'G', groupCode: 'ABC123', current, queue: [] };
}

function parallel(items: Item[]): GroupState {
  return { mode: 'parallel', groupId: 1, groupName: 'G', groupCode: 'ABC123', items };
}

describe('detectEvents snapshots', () => {
  it('emits nothing on the first snapshot', () => {
    const item = makeItem({ bids: [{ name: 'An', amount: 20000, at: 100 }] });
    const result = detectEvents(null, sequential(item));

    expect(result.bidEvent).toBeNull();
    expect(result.endedEvent).toBeNull();
    expect(result.snapshot.get(1)).toEqual({ status: 'active', latestBidAt: 100, currentPrice: 10000 });
  });

  it('emits nothing when the snapshot is unchanged', () => {
    const item = makeItem({ bids: [{ name: 'An', amount: 20000, at: 500 }] });
    const before = detectEvents(null, sequential(item));
    const result = detectEvents(before.snapshot, sequential(item));

    expect(result.bidEvent).toBeNull();
    expect(result.endedEvent).toBeNull();
  });

  it('handles a null current item', () => {
    const result = detectEvents(null, sequential(null));
    expect(result.snapshot.size).toBe(0);
    expect(result.bidEvent).toBeNull();
  });
});

describe('detectEvents bid events', () => {
  it('emits a bid event when a newer bid appears', () => {
    const before = detectEvents(null, sequential(makeItem({ currentPrice: 10000 })));
    const after = makeItem({
      currentPrice: 20000,
      topBidder: 'An',
      bids: [{ name: 'An', amount: 20000, at: 500 }],
    });

    const result = detectEvents(before.snapshot, sequential(after));

    expect(result.bidEvent).toEqual({
      itemId: 1,
      item: after,
      bid: { name: 'An', amount: 20000, at: 500 },
      previousPrice: 10000,
    });
  });

  it('still detects bids once the 30-bid cap is reached', () => {
    const capped = (latestAt: number) =>
      makeItem({
        currentPrice: latestAt,
        bids: Array.from({ length: 30 }, (_, i) => ({
          name: 'An',
          amount: latestAt - i,
          at: latestAt - i,
        })),
      });

    const before = detectEvents(null, sequential(capped(1000)));
    const result = detectEvents(before.snapshot, sequential(capped(2000)));

    expect(result.bidEvent).not.toBeNull();
    expect(result.bidEvent?.bid.at).toBe(2000);
  });

  it('tracks every item in a parallel group', () => {
    const before = detectEvents(
      null,
      parallel([makeItem({ id: 1 }), makeItem({ id: 2, currentPrice: 5000 })]),
    );
    const result = detectEvents(
      before.snapshot,
      parallel([
        makeItem({ id: 1 }),
        makeItem({ id: 2, currentPrice: 9000, bids: [{ name: 'Linh', amount: 9000, at: 700 }] }),
      ]),
    );

    expect(result.snapshot.size).toBe(2);
    expect(result.bidEvent?.itemId).toBe(2);
    expect(result.bidEvent?.previousPrice).toBe(5000);
  });
});

describe('detectEvents ended events', () => {
  it('emits an ended event on active to sold', () => {
    const before = detectEvents(null, sequential(makeItem({ status: 'active' })));
    const sold = makeItem({ status: 'sold', topBidder: 'An' });
    const result = detectEvents(before.snapshot, sequential(sold));

    expect(result.endedEvent).toEqual({ itemId: 1, item: sold });
  });

  it('emits an ended event on active to canceled', () => {
    const before = detectEvents(null, sequential(makeItem({ status: 'active' })));
    const canceled = makeItem({ status: 'canceled' });
    const result = detectEvents(before.snapshot, sequential(canceled));

    expect(result.endedEvent).toEqual({ itemId: 1, item: canceled });
  });

  it('does not re-emit an ended event on the following poll', () => {
    const sold = makeItem({ status: 'sold' });
    const first = detectEvents(null, sequential(makeItem({ status: 'active' })));
    const second = detectEvents(first.snapshot, sequential(sold));
    const third = detectEvents(second.snapshot, sequential(sold));

    expect(second.endedEvent).not.toBeNull();
    expect(third.endedEvent).toBeNull();
  });
});
