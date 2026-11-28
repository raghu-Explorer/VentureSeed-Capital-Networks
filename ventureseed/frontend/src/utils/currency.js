/**
 * Formats a numeric amount as Indian Rupee (INR - ₹)
 * @param {number} amount - The amount to format
 * @param {boolean} [compact=false] - If true, formats as 1.5L, 2.4Cr, etc.
 * @returns {string} Formatted currency string
 */
export const formatINR = (amount, compact = false) => {
  if (amount === undefined || amount === null || isNaN(amount)) {
    return '₹0';
  }

  const num = Number(amount);

  if (compact) {
    if (num >= 10000000) {
      return `₹${(num / 10000000).toFixed(2).replace(/\.00$/, '')} Cr`;
    }
    if (num >= 100000) {
      return `₹${(num / 100000).toFixed(2).replace(/\.00$/, '')} L`;
    }
    if (num >= 1000) {
      return `₹${(num / 1000).toFixed(1).replace(/\.0$/, '')} K`;
    }
    return `₹${num.toLocaleString('en-IN')}`;
  }

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
};

/**
 * Calculates percentage funded
 * @param {number} raised 
 * @param {number} goal 
 * @returns {number} Integer percentage clamped to min 0
 */
export const calculatePercentage = (raised, goal) => {
  if (!goal || goal <= 0) return 0;
  return Math.min(Math.round(((raised || 0) / goal) * 100), 1000);
};
