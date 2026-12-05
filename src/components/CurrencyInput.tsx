import React from 'react';

export function formatBRL(value: number, showCents = true): string {
  const safeValue = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: showCents ? 2 : 0,
    maximumFractionDigits: showCents ? 2 : 0,
  }).format(safeValue);
}

interface CurrencyInputProps {
  value: number;
  onChange: (newValue: number) => void;
  placeholder?: string;
  required?: boolean;
  className?: string;
  id?: string;
}

/**
 * Input monetário brasileiro (ATM-style):
 * Ao digitar números, formata automaticamente como R$ 0,00 -> R$ 125,00 -> R$ 1.250.000,00.
 */
export default function CurrencyInput({
  value,
  onChange,
  placeholder = 'R$ 0,00',
  required = false,
  className = '',
  id,
}: CurrencyInputProps) {
  const displayValue = formatBRL(Number.isFinite(value) ? value : 0, true);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitsOnly = e.target.value.replace(/\D/g, '');
    if (!digitsOnly) {
      onChange(0);
      return;
    }
    const cents = parseInt(digitsOnly, 10);
    onChange(cents / 100);
  };

  return (
    <input
      id={id}
      type="text"
      inputMode="numeric"
      required={required}
      placeholder={placeholder}
      value={displayValue}
      onChange={handleChange}
      className={className}
    />
  );
}
