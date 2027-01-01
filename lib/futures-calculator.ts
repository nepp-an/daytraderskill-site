export type FuturesContractCode = 'ES' | 'MES' | 'NQ' | 'MNQ' | 'CL' | 'GC' | 'CUSTOM';
export type TradeDirection = 'long' | 'short';
export type StopInputMode = 'price' | 'ticks';
export type RiskInputMode = 'percent' | 'dollar';

export interface FuturesContractSpec {
  code: FuturesContractCode;
  name: string;
  exchange: string;
  contractUnit: string;
  tickSize: number;
  tickValue: number;
  pointValue: number;
  defaultFee: number;
  defaultEntry: number;
  defaultStopLong: number;
  defaultStopShort: number;
  defaultStopTicks: number;
  priceDecimals: number;
  pairCode: FuturesContractCode | null;
  cmeSourceUrl: string;
}

export const CME_SPECS_VERIFIED_DATE = '2027-01-01';

export const FUTURES_CONTRACTS: Record<FuturesContractCode, FuturesContractSpec> = {
  ES: {
    code: 'ES',
    name: 'E-mini S&P 500',
    exchange: 'CME',
    contractUnit: '$50 × S&P 500 Index',
    tickSize: 0.25,
    tickValue: 12.5,
    pointValue: 50,
    defaultFee: 4.5,
    defaultEntry: 6000.0,
    defaultStopLong: 5990.0,
    defaultStopShort: 6010.0,
    defaultStopTicks: 40,
    priceDecimals: 2,
    pairCode: 'MES',
    cmeSourceUrl: 'https://www.cmegroup.com/markets/equities/sp/e-mini-sandp500.contractSpecs.html',
  },
  MES: {
    code: 'MES',
    name: 'Micro E-mini S&P 500',
    exchange: 'CME',
    contractUnit: '$5 × S&P 500 Index',
    tickSize: 0.25,
    tickValue: 1.25,
    pointValue: 5,
    defaultFee: 1.24,
    defaultEntry: 6000.0,
    defaultStopLong: 5990.0,
    defaultStopShort: 6010.0,
    defaultStopTicks: 40,
    priceDecimals: 2,
    pairCode: 'ES',
    cmeSourceUrl: 'https://www.cmegroup.com/markets/equities/sp/micro-e-mini-sandp-500.contractSpecs.html',
  },
  NQ: {
    code: 'NQ',
    name: 'E-mini Nasdaq-100',
    exchange: 'CME',
    contractUnit: '$20 × Nasdaq-100 Index',
    tickSize: 0.25,
    tickValue: 5.0,
    pointValue: 20,
    defaultFee: 4.5,
    defaultEntry: 21500.0,
    defaultStopLong: 21475.0,
    defaultStopShort: 21525.0,
    defaultStopTicks: 100,
    priceDecimals: 2,
    pairCode: 'MNQ',
    cmeSourceUrl: 'https://www.cmegroup.com/markets/equities/nasdaq/e-mini-nasdaq-100.contractSpecs.html',
  },
  MNQ: {
    code: 'MNQ',
    name: 'Micro E-mini Nasdaq-100',
    exchange: 'CME',
    contractUnit: '$2 × Nasdaq-100 Index',
    tickSize: 0.25,
    tickValue: 0.5,
    pointValue: 2,
    defaultFee: 1.24,
    defaultEntry: 21500.0,
    defaultStopLong: 21475.0,
    defaultStopShort: 21525.0,
    defaultStopTicks: 100,
    priceDecimals: 2,
    pairCode: 'NQ',
    cmeSourceUrl: 'https://www.cmegroup.com/markets/equities/nasdaq/micro-e-mini-nasdaq-100.contractSpecs.html',
  },
  CL: {
    code: 'CL',
    name: 'WTI Crude Oil',
    exchange: 'NYMEX (CME Group)',
    contractUnit: '1,000 U.S. barrels',
    tickSize: 0.01,
    tickValue: 10.0,
    pointValue: 1000,
    defaultFee: 5.1,
    defaultEntry: 72.5,
    defaultStopLong: 72.0,
    defaultStopShort: 73.0,
    defaultStopTicks: 50,
    priceDecimals: 2,
    pairCode: null,
    cmeSourceUrl: 'https://www.cmegroup.com/markets/energy/crude-oil/light-sweet-crude.contractSpecs.html',
  },
  GC: {
    code: 'GC',
    name: 'Gold',
    exchange: 'COMEX (CME Group)',
    contractUnit: '100 troy ounces',
    tickSize: 0.1,
    tickValue: 10.0,
    pointValue: 100,
    defaultFee: 5.1,
    defaultEntry: 2650.0,
    defaultStopLong: 2640.0,
    defaultStopShort: 2660.0,
    defaultStopTicks: 100,
    priceDecimals: 1,
    pairCode: null,
    cmeSourceUrl: 'https://www.cmegroup.com/markets/metals/precious/gold.contractSpecs.html',
  },
  CUSTOM: {
    code: 'CUSTOM',
    name: 'Custom Contract',
    exchange: 'User-defined',
    contractUnit: 'Custom',
    tickSize: 0.25,
    tickValue: 5.0,
    pointValue: 20,
    defaultFee: 4.0,
    defaultEntry: 100.0,
    defaultStopLong: 98.0,
    defaultStopShort: 102.0,
    defaultStopTicks: 8,
    priceDecimals: 2,
    pairCode: null,
    cmeSourceUrl: '',
  },
};

export const CME_PRESET_LIST: FuturesContractSpec[] = [
  FUTURES_CONTRACTS.ES,
  FUTURES_CONTRACTS.MES,
  FUTURES_CONTRACTS.NQ,
  FUTURES_CONTRACTS.MNQ,
  FUTURES_CONTRACTS.CL,
  FUTURES_CONTRACTS.GC,
];

export interface FuturesSizingInput {
  contractCode: FuturesContractCode;
  customTickSize?: number;
  customTickValue?: number;
  direction: TradeDirection;
  stopMode: StopInputMode;
  entryPrice?: number;
  stopPrice?: number;
  stopTicks?: number;
  accountBalance: number;
  riskMode: RiskInputMode;
  riskPercent?: number;
  riskDollars?: number;
  roundTripFee: number;
  slippageTicks: number;
  propDrawdownEnabled?: boolean;
  remainingDrawdown?: number;
}

export interface RTargetRow {
  multiple: number;
  label: string;
  targetTicks: number;
  targetPoints: number;
  targetPrice: number | null;
  grossPnl: number;
  netPnl: number;
}

export interface PairedContractComparison {
  code: FuturesContractCode;
  name: string;
  tickValue: number;
  pointValue: number;
  roundTripFee: number;
  riskPerContract: number;
  maxContracts: number;
  actualDollarRisk: number;
  actualRiskPercent: number;
}

export type FuturesSizingResult =
  | { ok: false; error: string }
  | {
      ok: true;
      contract: FuturesContractSpec;
      tickSize: number;
      tickValue: number;
      pointValue: number;
      stopDistanceTicks: number;
      stopDistancePoints: number;
      derivedStopPrice: number | null;
      accountRiskBudget: number;
      effectiveRiskBudget: number;
      priceRiskPerContract: number;
      slippageCostPerContract: number;
      feePerContract: number;
      totalRiskPerContract: number;
      accountRiskContracts: number;
      drawdownSafeContracts: number | null;
      maxContracts: number;
      limitingConstraint: 'account' | 'drawdown';
      actualDollarRisk: number;
      actualRiskPercent: number;
      unusedRiskBudget: number;
      pairComparison: PairedContractComparison | null;
      rTargets: RTargetRow[];
      rTargetContractBasis: number;
      isPreviewBasis: boolean;
    };

export function parsePositiveNumber(raw: string): number {
  const n = Number(raw);
  return Number.isFinite(n) ? n : NaN;
}

export function calculateFuturesPositionSize(input: FuturesSizingInput): FuturesSizingResult {
  const spec = FUTURES_CONTRACTS[input.contractCode];
  const tickSize =
    input.contractCode === 'CUSTOM' ? (input.customTickSize ?? NaN) : spec.tickSize;
  const tickValue =
    input.contractCode === 'CUSTOM' ? (input.customTickValue ?? NaN) : spec.tickValue;

  if (!Number.isFinite(tickSize) || tickSize <= 0) {
    return { ok: false, error: 'Tick size must be greater than zero.' };
  }
  if (!Number.isFinite(tickValue) || tickValue <= 0) {
    return { ok: false, error: 'Tick value must be greater than zero.' };
  }

  const pointValue = tickValue / tickSize;

  if (!Number.isFinite(input.accountBalance) || input.accountBalance <= 0) {
    return { ok: false, error: 'Account balance must be greater than $0.' };
  }

  if (!Number.isFinite(input.roundTripFee) || input.roundTripFee < 0) {
    return { ok: false, error: 'Round-trip commission/fees cannot be negative.' };
  }

  if (!Number.isFinite(input.slippageTicks) || input.slippageTicks < 0) {
    return { ok: false, error: 'Slippage ticks cannot be negative.' };
  }

  let accountRiskBudget = 0;
  if (input.riskMode === 'percent') {
    const pct = input.riskPercent ?? NaN;
    if (!Number.isFinite(pct) || pct <= 0 || pct > 100) {
      return { ok: false, error: 'Risk % must be greater than 0% and at most 100%.' };
    }
    accountRiskBudget = input.accountBalance * (pct / 100);
  } else {
    const dollars = input.riskDollars ?? NaN;
    if (!Number.isFinite(dollars) || dollars <= 0) {
      return { ok: false, error: 'Fixed dollar risk must be greater than $0.' };
    }
    accountRiskBudget = dollars;
  }

  let stopDistancePoints = 0;
  let stopDistanceTicks = 0;
  let derivedStopPrice: number | null = null;
  const entryPrice =
    input.entryPrice !== undefined && Number.isFinite(input.entryPrice) && input.entryPrice > 0
      ? input.entryPrice
      : null;

  if (input.stopMode === 'price') {
    const entry = input.entryPrice ?? NaN;
    const stop = input.stopPrice ?? NaN;
    if (!Number.isFinite(entry) || entry <= 0) {
      return { ok: false, error: 'Enter an entry price greater than 0.' };
    }
    if (!Number.isFinite(stop) || stop <= 0) {
      return { ok: false, error: 'Enter a stop-loss price greater than 0.' };
    }
    if (input.direction === 'long' && stop >= entry) {
      return { ok: false, error: 'For a Long trade, stop-loss price must be below entry price.' };
    }
    if (input.direction === 'short' && stop <= entry) {
      return { ok: false, error: 'For a Short trade, stop-loss price must be above entry price.' };
    }
    stopDistancePoints = Math.abs(entry - stop);
    stopDistanceTicks = stopDistancePoints / tickSize;
    derivedStopPrice = stop;
  } else {
    const ticks = input.stopTicks ?? NaN;
    if (!Number.isFinite(ticks) || ticks <= 0) {
      return { ok: false, error: 'Stop distance in ticks must be greater than 0.' };
    }
    stopDistanceTicks = ticks;
    stopDistancePoints = ticks * tickSize;
    if (entryPrice !== null) {
      derivedStopPrice =
        input.direction === 'long'
          ? entryPrice - stopDistancePoints
          : entryPrice + stopDistancePoints;
    }
  }

  const priceRiskPerContract = stopDistanceTicks * tickValue;
  const slippageCostPerContract = input.slippageTicks * tickValue;
  const feePerContract = input.roundTripFee;
  const totalRiskPerContract = priceRiskPerContract + slippageCostPerContract + feePerContract;

  if (!Number.isFinite(totalRiskPerContract) || totalRiskPerContract <= 0) {
    return { ok: false, error: 'Total risk per contract must be greater than $0.' };
  }

  const accountRiskContracts = Math.floor(accountRiskBudget / totalRiskPerContract);

  let drawdownSafeContracts: number | null = null;
  let effectiveRiskBudget = accountRiskBudget;
  let limitingConstraint: 'account' | 'drawdown' = 'account';

  if (input.propDrawdownEnabled) {
    const dd = input.remainingDrawdown ?? NaN;
    if (!Number.isFinite(dd) || dd <= 0) {
      return {
        ok: false,
        error: 'Remaining prop-firm drawdown limit must be greater than $0 when enabled.',
      };
    }
    drawdownSafeContracts = Math.floor(dd / totalRiskPerContract);
    if (dd < accountRiskBudget) {
      effectiveRiskBudget = dd;
      limitingConstraint = 'drawdown';
    }
  }

  const maxContracts =
    drawdownSafeContracts !== null
      ? Math.min(accountRiskContracts, drawdownSafeContracts)
      : accountRiskContracts;

  const actualDollarRisk = maxContracts * totalRiskPerContract;
  const actualRiskPercent = (actualDollarRisk / input.accountBalance) * 100;
  const unusedRiskBudget = Math.max(0, effectiveRiskBudget - actualDollarRisk);

  // Standard vs. Micro side-by-side comparison
  let pairComparison: PairedContractComparison | null = null;
  if (spec.pairCode) {
    const pairSpec = FUTURES_CONTRACTS[spec.pairCode];
    const pairFee = pairSpec.defaultFee;
    const pairRiskPerContract =
      stopDistanceTicks * pairSpec.tickValue +
      input.slippageTicks * pairSpec.tickValue +
      pairFee;
    const pairMax = Math.floor(effectiveRiskBudget / pairRiskPerContract);
    const pairActualRisk = pairMax * pairRiskPerContract;
    pairComparison = {
      code: pairSpec.code,
      name: pairSpec.name,
      tickValue: pairSpec.tickValue,
      pointValue: pairSpec.pointValue,
      roundTripFee: pairFee,
      riskPerContract: pairRiskPerContract,
      maxContracts: pairMax,
      actualDollarRisk: pairActualRisk,
      actualRiskPercent: (pairActualRisk / input.accountBalance) * 100,
    };
  }

  const rTargetContractBasis = maxContracts > 0 ? maxContracts : 1;
  const isPreviewBasis = maxContracts === 0;
  const multiples = [1, 1.5, 2, 3];
  const rTargets: RTargetRow[] = multiples.map((m) => {
    const targetTicks = stopDistanceTicks * m;
    const targetPoints = stopDistancePoints * m;
    const targetPrice =
      entryPrice !== null
        ? input.direction === 'long'
          ? entryPrice + targetPoints
          : entryPrice - targetPoints
        : null;
    const grossPnl = rTargetContractBasis * targetTicks * tickValue;
    const netPnl =
      grossPnl - rTargetContractBasis * (feePerContract + slippageCostPerContract);
    return {
      multiple: m,
      label: `${m}R`,
      targetTicks,
      targetPoints,
      targetPrice,
      grossPnl,
      netPnl,
    };
  });

  return {
    ok: true,
    contract: spec,
    tickSize,
    tickValue,
    pointValue,
    stopDistanceTicks,
    stopDistancePoints,
    derivedStopPrice,
    accountRiskBudget,
    effectiveRiskBudget,
    priceRiskPerContract,
    slippageCostPerContract,
    feePerContract,
    totalRiskPerContract,
    accountRiskContracts,
    drawdownSafeContracts,
    maxContracts,
    limitingConstraint,
    actualDollarRisk,
    actualRiskPercent,
    unusedRiskBudget,
    pairComparison,
    rTargets,
    rTargetContractBasis,
    isPreviewBasis,
  };
}
