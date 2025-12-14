import { Currency, HistoricalDataPoint } from "../types";

// Stałe kursy wymiany (przybliżone wartości rynkowe)
const FIXED_RATES: Record<string, number> = {
  'PLN-MAD': 2.48,
  'MAD-PLN': 0.40,
  'PLN-EUR': 0.23,
  'EUR-PLN': 4.31,
  'MAD-EUR': 0.09,
  'EUR-MAD': 10.75,
  // Waluta na samą siebie
  'PLN-PLN': 1,
  'MAD-MAD': 1,
  'EUR-EUR': 1,
};

/**
 * Returns a fixed exchange rate synchronously (simulating async for interface compatibility).
 */
export const fetchCurrentRate = async (
  from: Currency,
  to: Currency
): Promise<{ rate: number; sourceUrl?: string; sourceTitle?: string }> => {
  // Symulacja krótkiego opóźnienia dla lepszego UX (opcjonalne)
  await new Promise(resolve => setTimeout(resolve, 300));

  const key = `${from}-${to}`;
  const rate = FIXED_RATES[key];

  if (rate === undefined) {
    // Fallback calculation via EUR if direct pair missing (choć tutaj mamy wszystkie pary)
    const rateToEur = FIXED_RATES[`${from}-EUR`];
    const eurToTarget = FIXED_RATES[`EUR-${to}`];
    if (rateToEur && eurToTarget) {
      return { rate: rateToEur * eurToTarget };
    }
    return { rate: 1 };
  }

  return { rate };
};

/**
 * Generates mock historical data based on the fixed rate with slight variations.
 */
export const fetchHistoricalData = async (
  from: Currency,
  to: Currency
): Promise<HistoricalDataPoint[]> => {
  const currentRateObj = await fetchCurrentRate(from, to);
  const baseRate = currentRateObj.rate;
  
  const history: HistoricalDataPoint[] = [];
  const today = new Date();

  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    
    // Dodajemy małą losową zmienność (+/- 1%) aby wykres wyglądał realistycznie
    const variation = baseRate * (Math.random() * 0.02 - 0.01); 
    
    history.push({
      date: date.toISOString().split('T')[0],
      rate: baseRate + variation
    });
  }

  return history.reverse();
};