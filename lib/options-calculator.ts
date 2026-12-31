export type OptionType = 'call' | 'put';
export type OptionPosition = 'long' | 'short';

export const SHARES_PER_CONTRACT = 100;

export interface OptionsInput {
  optionType: OptionType;
  position: OptionPosition;
  strike: number;
  premium: number;
  contracts: number;
  expiryPrice: number;
}

export interface OptionsCalculation {
  ok: true;
  optionType: OptionType;
  position: OptionPosition;
  strike: number;
  premium: number;
  contracts: number;
  expiryPrice: number;
  totalPremium: number;
  breakeven: number | null;
  maxProfit: number | null; // null = Unlimited
  maxLoss: number | null; // null = Unlimited
  intrinsicAtExpiry: number;
  pnlAtExpiry: number;
  returnPct: number | null;
}

export interface OptionsCalculationError {
  ok: false;
  errors: string[];
}

export interface ExpiryTableRow {
  price: number;
  intrinsicPerShare: number;
  pnl: number;
  status: 'ITM' | 'ATM' | 'OTM';
  isBreakeven: boolean;
  isSelectedExpiry: boolean;
}

export function parseNumericInput(value: string): number {
  const cleaned = value.replace(/[$,\s]/g, '');
  if (cleaned === '') return Number.NaN;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
}

export function intrinsicValuePerShare(
  optionType: OptionType,
  strike: number,
  stockPrice: number,
): number {
  if (optionType === 'call') {
    return Math.max(0, stockPrice - strike);
  }
  return Math.max(0, strike - stockPrice);
}

export function pnlAtExpiryPrice(
  optionType: OptionType,
  position: OptionPosition,
  strike: number,
  premium: number,
  contracts: number,
  stockPrice: number,
): number {
  const intrinsic = intrinsicValuePerShare(optionType, strike, stockPrice);
  const multiplier = SHARES_PER_CONTRACT * contracts;
  if (position === 'long') {
    return (intrinsic - premium) * multiplier;
  }
  return (premium - intrinsic) * multiplier;
}

export function calculateOptionsPosition(
  input: OptionsInput,
): OptionsCalculation | OptionsCalculationError {
  const { optionType, position, strike, premium, contracts, expiryPrice } = input;
  const errors: string[] = [];

  if (!Number.isFinite(strike) || strike <= 0) {
    errors.push('Enter a strike price greater than zero.');
  }
  if (!Number.isFinite(premium) || premium < 0) {
    errors.push('Enter a premium per share of zero or more.');
  }
  if (!Number.isFinite(contracts) || contracts <= 0 || !Number.isInteger(contracts)) {
    errors.push('Enter a whole number of contracts (1 or more).');
  }
  if (!Number.isFinite(expiryPrice) || expiryPrice < 0) {
    errors.push('Enter an expiry price of zero or more.');
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  const multiplier = SHARES_PER_CONTRACT * contracts;
  const totalPremium = premium * multiplier;
  const rawBreakeven = optionType === 'call' ? strike + premium : strike - premium;
  const breakeven = rawBreakeven >= 0 ? rawBreakeven : null;

  let maxProfit: number | null;
  let maxLoss: number | null;

  if (position === 'long' && optionType === 'call') {
    maxProfit = null; // Unlimited
    maxLoss = totalPremium;
  } else if (position === 'long' && optionType === 'put') {
    maxProfit = (strike - premium) * multiplier;
    maxLoss = totalPremium;
  } else if (position === 'short' && optionType === 'call') {
    maxProfit = totalPremium;
    maxLoss = null; // Unlimited
  } else {
    // short put
    maxProfit = totalPremium;
    maxLoss = Math.max(0, (strike - premium) * multiplier);
  }

  const intrinsicAtExpiry = intrinsicValuePerShare(optionType, strike, expiryPrice);
  const pnlAtExpiry = pnlAtExpiryPrice(
    optionType,
    position,
    strike,
    premium,
    contracts,
    expiryPrice,
  );
  const returnPct = totalPremium > 0 ? (pnlAtExpiry / totalPremium) * 100 : null;

  return {
    ok: true,
    optionType,
    position,
    strike,
    premium,
    contracts,
    expiryPrice,
    totalPremium,
    breakeven,
    maxProfit,
    maxLoss,
    intrinsicAtExpiry,
    pnlAtExpiry,
    returnPct,
  };
}

export function chooseTableStep(strike: number): number {
  if (strike < 10) return 0.5;
  if (strike < 20) return 2;
  if (strike < 40) return 2.5;
  if (strike <= 250) return 5;
  if (strike <= 600) return 10;
  return Math.max(25, Math.round((strike * 0.05) / 5) * 5);
}

export function buildExpiryTable(calc: OptionsCalculation): ExpiryTableRow[] {
  const step = chooseTableStep(calc.strike);
  const rowsCount = 9;
  const half = Math.floor(rowsCount / 2);
  let start = calc.strike - half * step;
  if (start < 0) {
    start = 0;
  }

  const rows: ExpiryTableRow[] = [];
  for (let i = 0; i < rowsCount; i += 1) {
    const price = Number((start + i * step).toFixed(4));
    const intrinsicPerShare = intrinsicValuePerShare(calc.optionType, calc.strike, price);
    const pnl = pnlAtExpiryPrice(
      calc.optionType,
      calc.position,
      calc.strike,
      calc.premium,
      calc.contracts,
      price,
    );

    let status: 'ITM' | 'ATM' | 'OTM';
    if (Math.abs(price - calc.strike) < 1e-6) {
      status = 'ATM';
    } else if (intrinsicPerShare > 0) {
      status = 'ITM';
    } else {
      status = 'OTM';
    }

    const isBreakeven =
      calc.breakeven !== null && Math.abs(price - calc.breakeven) < 1e-6;
    const isSelectedExpiry = Math.abs(price - calc.expiryPrice) < 1e-6;

    rows.push({
      price,
      intrinsicPerShare,
      pnl,
      status,
      isBreakeven,
      isSelectedExpiry,
    });
  }
  return rows;
}
