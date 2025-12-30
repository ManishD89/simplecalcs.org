"use client";

import { Button } from "@/components/ui/button";

export type Currency = "USD" | "EUR" | "GBP";

interface CurrencyToggleProps {
  value: Currency;
  onChange: (currency: Currency) => void;
}

const currencies: Currency[] = ["USD", "EUR", "GBP"];

const currencySymbols: Record<Currency, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
};

export { currencySymbols };

export function CurrencyToggle({ value, onChange }: CurrencyToggleProps) {
  return (
    <div className="flex gap-2">
      {currencies.map((currency) => (
        <Button
          key={currency}
          type="button"
          variant={value === currency ? "default" : "outline"}
          onClick={() => onChange(currency)}
          className="flex-1"
        >
          {currencySymbols[currency]} {currency}
        </Button>
      ))}
    </div>
  );
}
