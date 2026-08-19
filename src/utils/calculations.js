/**
 * Calculates total income from a list of transactions
 */
export const calculateTotalIncome = (transactions = []) => {
  return transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount || 0), 0);
};

/**
 * Calculates total expense from a list of transactions
 */
export const calculateTotalExpenses = (transactions = []) => {
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount || 0), 0);
};

/**
 * Calculates current balance (Total Income - Total Expenses)
 */
export const calculateBalance = (transactions = []) => {
  const income = calculateTotalIncome(transactions);
  const expense = calculateTotalExpenses(transactions);
  return income - expense;
};

/**
 * Aggregates expenses by category for Donut/Pie Chart
 */
export const getCategoryExpenseData = (transactions = []) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  
  const categoryMap = expenses.reduce((acc, t) => {
    const cat = t.category || 'Other';
    acc[cat] = (acc[cat] || 0) + Number(t.amount || 0);
    return acc;
  }, {});

  // Convert to array format expected by Recharts
  return Object.keys(categoryMap).map(category => ({
    name: category,
    value: categoryMap[category]
  })).sort((a, b) => b.value - a.value);
};

/**
 * Aggregates Income vs Expense grouped by Month or Date for Bar Chart
 */
export const getMonthlyIncomeVsExpenseData = (transactions = []) => {
  if (!transactions.length) return [];

  // Group transactions by YYYY-MM
  const monthMap = {};

  transactions.forEach(t => {
    if (!t.date) return;
    const monthKey = t.date.substring(0, 7); // e.g. "2026-08"
    
    if (!monthMap[monthKey]) {
      monthMap[monthKey] = { income: 0, expense: 0 };
    }

    if (t.type === 'income') {
      monthMap[monthKey].income += Number(t.amount || 0);
    } else if (t.type === 'expense') {
      monthMap[monthKey].expense += Number(t.amount || 0);
    }
  });

  // Sort by date ascending
  const sortedMonths = Object.keys(monthMap).sort();

  return sortedMonths.map(key => {
    const [year, month] = key.split('-');
    const dateObj = new Date(parseInt(year), parseInt(month) - 1, 1);
    const monthLabel = dateObj.toLocaleString('default', { month: 'short', year: '2-digit' });

    return {
      month: monthLabel,
      Income: Math.round(monthMap[key].income * 100) / 100,
      Expense: Math.round(monthMap[key].expense * 100) / 100
    };
  });
};
