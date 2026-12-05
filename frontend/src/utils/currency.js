/**
 * Formats a numeric amount as Indian Rupees, showing paise only when needed.
 */
export const formatPrice = (value) => {
  const amount = Number(value) || 0;
  const hasPaise = Math.round(amount * 100) % 100 !== 0;

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: hasPaise ? 2 : 0,
    maximumFractionDigits: hasPaise ? 2 : 0,
  }).format(amount);
};
