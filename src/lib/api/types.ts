export type ItemStatus = 'queued' | 'active' | 'sold' | 'canceled';

export type Bid = {
  name: string;
  amount: number;
  at: number;
};

export type Item = {
  id: number;
  groupId: number;
  name: string;
  seller: string;
  image: string;
  startPrice: number;
  minutes: number;
  currentPrice: number;
  topBidder: string | null;
  status: ItemStatus;
  endsAt: number | null;
  position: number | null;
  ownerToken: string | null;
  createdAt: number;
  resolvedAt: number | null;
  bids: Bid[];
};

export type GroupMode = 'sequential' | 'parallel';

export type SequentialState = {
  mode: 'sequential';
  groupId: number;
  groupName: string;
  groupCode: string;
  current: Item | null;
  queue: Item[];
};

export type ParallelState = {
  mode: 'parallel';
  groupId: number;
  groupName: string;
  groupCode: string;
  items: Item[];
};

export type GroupState = SequentialState | ParallelState;

export type GroupSummary = {
  code: string;
  name: string;
  mode: GroupMode;
};
