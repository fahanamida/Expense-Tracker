// LocalStorage Keys
const KEYS = {
  USERS: 'users',
  CURRENT_USER: 'currentUser',
  TRANSACTIONS: 'transactions'
};

/* ==========================================================================
   USER AUTHENTICATION FUNCTIONS
   ========================================================================== */

export const getUsers = () => {
  try {
    const users = localStorage.getItem(KEYS.USERS);
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error('Error reading users from localStorage:', error);
    return [];
  }
};

export const registerUser = ({ name, email, password }) => {
  const users = getUsers();
  const normalizedEmail = email.toLowerCase().trim();

  // Check if email already registered
  const existingUser = users.find(u => u.email.toLowerCase() === normalizedEmail);
  if (existingUser) {
    return { success: false, message: 'Email address is already registered.' };
  }

  const newUser = {
    id: `user-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    name: name.trim(),
    email: normalizedEmail,
    password: password // Demo/frontend authentication
  };

  users.push(newUser);
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));

  // NOTE: Newly registered users start with NO sample data and are NOT automatically logged in.
  return { success: true, user: newUser };
};

export const loginUser = (email, password) => {
  const users = getUsers();
  const normalizedEmail = email.toLowerCase().trim();

  const user = users.find(
    u => u.email.toLowerCase() === normalizedEmail && u.password === password
  );

  if (!user) {
    return { success: false, message: 'Invalid email or password.' };
  }

  setCurrentUser(user);
  return { success: true, user };
};

export const getCurrentUser = () => {
  try {
    const userStr = localStorage.getItem(KEYS.CURRENT_USER);
    return userStr ? JSON.parse(userStr) : null;
  } catch (error) {
    console.error('Error reading current user:', error);
    return null;
  }
};

export const setCurrentUser = (user) => {
  if (!user) {
    localStorage.removeItem(KEYS.CURRENT_USER);
  } else {
    // Store user info without password
    const safeUser = { id: user.id, name: user.name, email: user.email };
    localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(safeUser));
  }
};

export const updateCurrentUserProfile = (updatedName) => {
  const currentUser = getCurrentUser();
  if (!currentUser) return false;

  const users = getUsers();
  const userIndex = users.findIndex(u => u.id === currentUser.id);

  if (userIndex !== -1) {
    users[userIndex].name = updatedName;
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
  }

  currentUser.name = updatedName;
  setCurrentUser(currentUser);
  return true;
};

export const logoutUser = () => {
  localStorage.removeItem(KEYS.CURRENT_USER);
};

/* ==========================================================================
   TRANSACTION CRUD FUNCTIONS (ISOLATED PER USER)
   ========================================================================== */

export const getAllTransactions = () => {
  try {
    const transactions = localStorage.getItem(KEYS.TRANSACTIONS);
    return transactions ? JSON.parse(transactions) : [];
  } catch (error) {
    console.error('Error reading transactions:', error);
    return [];
  }
};

export const getUserTransactions = (userId) => {
  if (!userId) return [];
  const all = getAllTransactions();
  return all.filter(t => t.userId === userId);
};

export const getTransactionById = (userId, id) => {
  const userTxns = getUserTransactions(userId);
  return userTxns.find(t => t.id === id) || null;
};

export const addTransaction = (userId, transactionData) => {
  if (!userId) return { success: false, message: 'User not authenticated' };

  const all = getAllTransactions();
  const newTransaction = {
    id: `txn-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    userId: userId,
    type: transactionData.type, // 'income' or 'expense'
    amount: parseFloat(transactionData.amount),
    category: transactionData.category,
    description: transactionData.description.trim(),
    date: transactionData.date
  };

  all.push(newTransaction);
  localStorage.setItem(KEYS.TRANSACTIONS, JSON.stringify(all));
  return { success: true, transaction: newTransaction };
};

export const updateTransaction = (userId, id, updatedData) => {
  if (!userId) return { success: false, message: 'User not authenticated' };

  const all = getAllTransactions();
  const index = all.findIndex(t => t.id === id && t.userId === userId);

  if (index === -1) {
    return { success: false, message: 'Transaction not found' };
  }

  all[index] = {
    ...all[index],
    type: updatedData.type,
    amount: parseFloat(updatedData.amount),
    category: updatedData.category,
    description: updatedData.description.trim(),
    date: updatedData.date
  };

  localStorage.setItem(KEYS.TRANSACTIONS, JSON.stringify(all));
  return { success: true, transaction: all[index] };
};

export const deleteTransaction = (userId, id) => {
  if (!userId) return { success: false, message: 'User not authenticated' };

  const all = getAllTransactions();
  const filtered = all.filter(t => !(t.id === id && t.userId === userId));

  localStorage.setItem(KEYS.TRANSACTIONS, JSON.stringify(filtered));
  return { success: true };
};

export const clearUserTransactions = (userId) => {
  if (!userId) return;
  const all = getAllTransactions().filter(t => t.userId !== userId);
  localStorage.setItem(KEYS.TRANSACTIONS, JSON.stringify(all));
};
