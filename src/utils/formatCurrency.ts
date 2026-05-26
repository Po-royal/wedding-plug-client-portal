// src/utils/formatCurrency.ts
export const formatCurrency = (amount: number, currencyCode: string = 'TZS'): string => {
  const formattedValue = new Intl.NumberFormat('en-US', {
    style: 'decimal',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);

  return `${currencyCode} ${formattedValue}`;
};