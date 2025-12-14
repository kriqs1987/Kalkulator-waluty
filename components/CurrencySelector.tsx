import React from 'react';
import { Currency, CURRENCY_LABELS, CURRENCY_FLAGS } from '../types';
import { ChevronDown } from 'lucide-react';

interface Props {
  value: Currency;
  onChange: (c: Currency) => void;
  label: string;
}

const CurrencySelector: React.FC<Props> = ({ value, onChange, label }) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as Currency)}
          className="w-full appearance-none bg-white border border-slate-200 text-slate-900 py-3 pl-4 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm text-base font-medium"
        >
          {Object.values(Currency).map((c) => (
            <option key={c} value={c}>
              {c} - {CURRENCY_LABELS[c]}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
            <span className="mr-2 text-xl">{CURRENCY_FLAGS[value]}</span>
            <ChevronDown size={16} />
        </div>
      </div>
    </div>
  );
};

export default CurrencySelector;
