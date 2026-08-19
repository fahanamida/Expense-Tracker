/**
 * Formats a numeric value into currency format ($1,234.56)
 */
export const formatCurrency = (amount = 0, currencySymbol = '$') => {
  const numeric = Number(amount);
  if (isNaN(numeric)) return `${currencySymbol}0.00`;
  
  return `${currencySymbol}${numeric.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
};

/**
 * Formats an ISO date string (YYYY-MM-DD) into readable format (e.g. Aug 19, 2026)
 */
export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString + 'T00:00:00'); // append time to avoid timezone offset shifts
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

/**
 * Predefined Categories for validation & select menus
 */
export const EXPENSE_CATEGORIES = [
  'Food',
  'Shopping',
  'Transport',
  'Bills',
  'Entertainment',
  'Health',
  'Education',
  'Other'
];

export const INCOME_CATEGORIES = [
  'Salary',
  'Freelance',
  'Business',
  'Gift',
  'Other'
];
