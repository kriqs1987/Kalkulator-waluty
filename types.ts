export enum Currency {
  PLN = 'PLN',
  MAD = 'MAD',
  EUR = 'EUR',
}

export interface ExchangeRateData {
  rate: number;
  lastUpdated: string;
  sourceUrl?: string;
  sourceTitle?: string;
}

export interface HistoricalDataPoint {
  date: string;
  rate: number;
}

export interface ConversionResult {
  amount: number;
  from: Currency;
  to: Currency;
  result: number;
  rate: number;
}

export const CURRENCY_LABELS: Record<Currency, string> = {
  [Currency.PLN]: 'Polski Złoty (PLN)',
  [Currency.MAD]: 'Dirham Marokański (MAD)',
  [Currency.EUR]: 'Euro (EUR)',
};

export const CURRENCY_FLAGS: Record<Currency, string> = {
  [Currency.PLN]: '🇵🇱',
  [Currency.MAD]: '🇲🇦',
  [Currency.EUR]: '🇪🇺',
};