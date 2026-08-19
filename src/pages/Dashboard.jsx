import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import SummaryCard from '../components/SummaryCard';
import ExpenseChart from '../components/ExpenseChart';
import IncomeExpenseChart from '../components/IncomeExpenseChart';
import TransactionTable from '../components/TransactionTable';
import TransactionCard from '../components/TransactionCard';
import ConfirmModal from '../components/ConfirmModal';
import EmptyState from '../components/EmptyState';
import Toast from '../components/Toast';

import { 
  getCurrentUser, 
  getUserTransactions, 
  deleteTransaction
} from '../utils/localStorage';

import { 
  calculateTotalIncome, 
  calculateTotalExpenses, 
  calculateBalance,
  getCategoryExpenseData,
  getMonthlyIncomeVsExpenseData 
} from '../utils/calculations';

const Dashboard = () => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [deleteModalTxn, setDeleteModalTxn] = useState(null);
  const [toast, setToast] = useState(null);

  const currentUser = getCurrentUser();

  const loadData = () => {
    if (currentUser) {
      const data = getUserTransactions(currentUser.id);
      // Sort by date descending
      data.sort((a, b) => new Date(b.date) - new Date(a.date));
      setTransactions(data);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Financial Metrics
  const totalIncome = useMemo(() => calculateTotalIncome(transactions), [transactions]);
  const totalExpense = useMemo(() => calculateTotalExpenses(transactions), [transactions]);
  const totalBalance = useMemo(() => calculateBalance(transactions), [transactions]);
  const count = transactions.length;

  // Chart data
  const categoryData = useMemo(() => getCategoryExpenseData(transactions), [transactions]);
  const monthlyData = useMemo(() => getMonthlyIncomeVsExpenseData(transactions), [transactions]);

  // Recent transactions (top 5)
  const recentTransactions = useMemo(() => transactions.slice(0, 5), [transactions]);

  const handleDeleteConfirm = () => {
    if (deleteModalTxn && currentUser) {
      deleteTransaction(currentUser.id, deleteModalTxn.id);
      setToast({ type: 'success', message: 'Transaction deleted successfully.' });
      setDeleteModalTxn(null);
      loadData();
    }
  };

  return (
    <div className="app-wrapper">
      <Sidebar 
        isOpen={mobileSidebarOpen} 
        onCloseMobile={() => setMobileSidebarOpen(false)} 
      />

      <div className="main-content">
        <Navbar 
          onToggleSidebar={() => setMobileSidebarOpen(prev => !prev)} 
          title="Dashboard"
        />

        <div className="content-body">
          {/* Welcome Header */}
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
            <div>
              <h3 className="fw-bold text-white mb-1">
                Hello, {currentUser?.name || 'User'}! 👋
              </h3>
              <p className="text-secondary small mb-0">
                Here is your current financial summary and cash flow breakdown.
              </p>
            </div>
            
            <div>
              <Link 
                to="/add-transaction" 
                className="btn btn-primary-custom btn-sm rounded-3 d-flex align-items-center gap-1.5"
              >
                <i className="bi bi-plus-lg"></i> Add Entry
              </Link>
            </div>
          </div>

          {/* Summary Metric Cards */}
          <div className="row g-3 mb-4">
            <div className="col-12 col-sm-6 col-xl-3">
              <SummaryCard 
                title="Total Balance"
                amount={totalBalance}
                type="balance"
                icon="bi-wallet2"
                subtitle="Net position (Income - Expense)"
              />
            </div>
            <div className="col-12 col-sm-6 col-xl-3">
              <SummaryCard 
                title="Total Income"
                amount={totalIncome}
                type="income"
                icon="bi-arrow-down-left-circle"
                subtitle="Total inflows recorded"
              />
            </div>
            <div className="col-12 col-sm-6 col-xl-3">
              <SummaryCard 
                title="Total Expense"
                amount={totalExpense}
                type="expense"
                icon="bi-arrow-up-right-circle"
                subtitle="Total outflows recorded"
              />
            </div>
            <div className="col-12 col-sm-6 col-xl-3">
              <SummaryCard 
                title="Transactions"
                amount={count}
                type="count"
                icon="bi-receipt"
                subtitle="Total entries logged"
              />
            </div>
          </div>

          {/* Charts Row */}
          <div className="row g-3 mb-4">
            {/* Expense Breakdown Pie/Donut Chart */}
            <div className="col-12 col-lg-5">
              <div className="custom-card p-3.5 h-100">
                <div className="d-flex align-items-center justify-content-between mb-3 border-bottom border-secondary-subtle pb-2">
                  <h5 className="fs-6 fw-bold mb-0 text-white">Expenses by Category</h5>
                  <span className="badge bg-danger-subtle text-danger border border-danger-subtle fw-semibold">
                    Category Breakdown
                  </span>
                </div>
                <ExpenseChart data={categoryData} />
              </div>
            </div>

            {/* Income vs Expense Bar Chart */}
            <div className="col-12 col-lg-7">
              <div className="custom-card p-3.5 h-100">
                <div className="d-flex align-items-center justify-content-between mb-3 border-bottom border-secondary-subtle pb-2">
                  <h5 className="fs-6 fw-bold mb-0 text-white">Income vs Expense</h5>
                  <span className="badge bg-primary-subtle text-primary border border-primary-subtle fw-semibold">
                    Monthly Overview
                  </span>
                </div>
                <IncomeExpenseChart data={monthlyData} />
              </div>
            </div>
          </div>

          {/* Recent Transactions List */}
          <div className="custom-card p-3.5">
            <div className="d-flex align-items-center justify-content-between mb-3 border-bottom border-secondary-subtle pb-2">
              <div>
                <h5 className="fs-6 fw-bold mb-0 text-white">Recent Activity</h5>
                <span className="text-secondary extra-small">Last 5 logged transactions</span>
              </div>
              {transactions.length > 0 && (
                <Link to="/transactions" className="btn btn-link btn-sm text-primary fw-semibold p-0 text-decoration-none">
                  View All ({transactions.length}) <i className="bi bi-arrow-right"></i>
                </Link>
              )}
            </div>

            {recentTransactions.length === 0 ? (
              <EmptyState 
                title="No transactions yet"
                message="Your recent transactions will appear here once you add your first income or expense entry."
              />
            ) : (
              <>
                {/* Desktop View */}
                <div className="d-none d-md-block">
                  <TransactionTable 
                    transactions={recentTransactions}
                    onDeleteClick={(t) => setDeleteModalTxn(t)}
                  />
                </div>

                {/* Mobile View */}
                <div className="d-md-none">
                  {recentTransactions.map(t => (
                    <TransactionCard 
                      key={t.id}
                      transaction={t}
                      onDeleteClick={(t) => setDeleteModalTxn(t)}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <ConfirmModal 
        isOpen={!!deleteModalTxn}
        transaction={deleteModalTxn}
        onClose={() => setDeleteModalTxn(null)}
        onConfirm={handleDeleteConfirm}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};

export default Dashboard;
