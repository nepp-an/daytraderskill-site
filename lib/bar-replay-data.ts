import spyBars from '@/public/data/bars/spy.json';
import qqqBars from '@/public/data/bars/qqq.json';
import aaplBars from '@/public/data/bars/aapl.json';
import nvdaBars from '@/public/data/bars/nvda.json';
import type { BarTuple, ReplaySymbol } from './bar-replay';

export const REPLAY_BARS: Record<ReplaySymbol, readonly BarTuple[]> = {
  SPY: spyBars as unknown as readonly BarTuple[],
  QQQ: qqqBars as unknown as readonly BarTuple[],
  AAPL: aaplBars as unknown as readonly BarTuple[],
  NVDA: nvdaBars as unknown as readonly BarTuple[],
};
