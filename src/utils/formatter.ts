/**
 * Formats a number to Rupiah (IDR) currency format.
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Formats a crypto asset quantity to avoid unnecessary trailing zeros,
 * supporting up to 8 decimal places.
 */
export function formatQuantity(value: number): string {
  // If integer, return it. Otherwise format with up to 8 decimals
  if (Number.isInteger(value)) {
    return value.toString();
  }
  
  // Custom format to strip trailing zeros after decimal
  const formatted = value.toFixed(8);
  return parseFloat(formatted).toString();
}

/**
 * Formats percentage changes with a + or - prefix.
 */
export function formatPercentage(value: number): string {
  const prefix = value >= 0 ? '+' : '';
  return `${prefix}${value.toFixed(2)}%`;
}
