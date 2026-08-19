import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import TransactionTable from '../components/TransactionTable';
import TransactionCard from '../components/TransactionCard';
import ConfirmModal from '../components/ConfirmModal';
import EmptyState from '../components/EmptyState';
import Toast from '../components/Toast';

import { getCurrentUser, getUserTransactions, deleteTransaction } from '../utils/localStorage';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../utils/formatters';

const Transactions = () => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [deleteModalTxn, setDeleteModalTxn] = useState(null);
  const [toast, setToast] = useState(null);

  // Filters State
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [sortBy, setSortBy] = useState('date-desc');

  const currentUser = getCurrentUser();

  const loadData = () => {
    if (currentUser) {
      const data = getUserTransactions(currentUser.id);
      setTransactions(data);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDeleteConfirm = () => {
    if (deleteModalTxn && currentUser) {
      deleteTransaction(currentUser.id, deleteModalTxn.id);
      setToast({ type: 'success', message: 'Transaction removed successfully.' });
      setDeleteModalTxn(null);
      loadData();
    }
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setTypeFilter('all');
    setCategoryFilter('all');
    setStartDate('');
    setEndDate('');
    setSortBy('date-desc');
  };

  // Combine categories for filter dropdown
  const allCategories = useMemo(() => {
    return Array.from(new Set([...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES]));
  }, []);

  // Filter & Sort Transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      // Search
      const searchLower = searchTerm.toLowerCase().trim();
      const matchesSearch = !searchLower || 
        t.description.toLowerCase().includes(searchLower) ||
        t.category.toLowerCase().includes(searchLower);

      // Type Filter
      const matchesType = typeFilter === 'all' || t.type === typeFilter;

      // Category Filter
      const matchesCategory = categoryFilter === 'all' || t.category === categoryFilter;

      // Date Range Filter
      let matchesStartDate = true;
      let matchesEndDate = true;
      if (startDate) {
        matchesStartDate = t.date >= startDate;
      }
      if (endDate) {
        matchesEndDate = t.date <= endDate;
      }

      return matchesSearch && matchesType && matchesCategory && matchesStartDate && matchesEndDate;
    }).sort((a, b) => {
      if (sortBy === 'date-desc') {
        return new Date(b.date) - new Date(a.date);
      } else if (sortBy === 'date-asc') {
        return new Date(a.date) - new Date(b.date);
      } else if (sortBy === 'amount-desc') {
        return Number(b.amount) - Number(a.amount);
      } else if (sortBy === 'amount-asc') {
        return Number(a.amount) - Number(b.amount);
      }
      return 0;
    });
  }, [transactions, searchTerm, typeFilter, categoryFilter, startDate, endDate, sortBy]);

  return (
    <div className="app-wrapper">
      <Sidebar 
        isOpen={mobileSidebarOpen} 
        onCloseMobile={() => setMobileSidebarOpen(false)} 
      />

      <div className="main-content">
        <Navbar 
          onToggleSidebar={() => setMobileSidebarOpen(prev => !prev)} 
          title="Transactions History"
        />

        <div className="content-body">
          {/* Header */}
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
            <div>
              <h3 className="fw-bold text-white mb-1">All Transactions</h3>
              <p className="text-secondary small mb-0">
                Search, filter, edit and manage all your income & expense entries.
              </p>
            </div>
            <Link 
              to="/add-transaction" 
              className="btn btn-primary-custom btn-sm rounded-3 d-flex align-items-center gap-1.5"
            >
              <i className="bi bi-plus-lg"></i> Add New Entry
            </Link>
          </div>

          {/* Search & Filter Controls Card */}
          <div className="custom-card p-3.5 mb-4">
            <div className="row g-2.5 align-items-end">
              {/* Search Box */}
              <div className="col-12 col-md-4">
                <label className="form-label extra-small text-uppercase mb-1">
                  Search
                </label>
                <div className="input-group">
                  <span className="input-group-text auth-input-icon border-end-0">
                    <i className="bi bi-search"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control form-control-custom border-start-0"
                    placeholder="Search by description or category..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  {searchTerm && (
                    <button 
                      className="btn btn-dark-surface border border-start-0 text-white"
                      onClick={() => setSearchTerm('')}
                    >
                      <i className="bi bi-x"></i>
                    </button>
                  )}
                </div>
              </div>

              {/* Type Filter */}
              <div className="col-6 col-md-2">
                <label className="form-label extra-small text-uppercase mb-1">
                  Type
                </label>
                <select
                  className="form-select form-select-custom"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                >
                  <option value="all">All Types</option>
                  <option value="income">Income (+)</option>
                  <option value="expense">Expense (-)</option>
                </select>
              </div>

              {/* Category Filter */}
              <div className="col-6 col-md-2">
                <label className="form-label extra-small text-uppercase mb-1">
                  Category
                </label>
                <select
                  className="form-select form-select-custom"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                >
                  <option value="all">All Categories</option>
                  {allCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Sort By */}
              <div className="col-12 col-md-4">
                <label className="form-label extra-small text-uppercase mb-1">
                  Sort By
                </label>
                <div className="d-flex gap-2">
                  <select
                    className="form-select form-select-custom flex-grow-1"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="date-desc">Date (Newest First)</option>
                    <option value="date-asc">Date (Oldest First)</option>
                    <option value="amount-desc">Amount (Highest First)</option>
                    <option value="amount-asc">Amount (Lowest First)</option>
                  </select>

                  <button
                    className="btn btn-dark-surface rounded-3 border d-flex align-items-center justify-content-center px-3"
                    onClick={handleResetFilters}
                    title="Reset All Filters"
                  >
                    <i className="bi bi-arrow-counterclockwise me-1 text-primary"></i> Reset
                  </button>
                </div>
              </div>
            </div>

            {/* Date Range Collapsible Filters */}
            <div className="row g-2.5 mt-2 pt-2 border-top border-secondary-subtle">
              <div className="col-6 col-md-3">
                <label className="form-label extra-small mb-1">From Date</label>
                <input
                  type="date"
                  className="form-control form-control-sm form-control-custom"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="col-6 col-md-3">
                <label className="form-label extra-small mb-1">To Date</label>
                <input
                  type="date"
                  className="form-control form-control-sm form-control-custom"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
              <div className="col-12 col-md-6 d-flex align-items-end justify-content-end">
                <span className="text-secondary small">
                  Showing <strong className="text-white">{filteredTransactions.length}</strong> of <strong className="text-white">{transactions.length}</strong> entries
                </span>
              </div>
            </div>
          </div>

          {/* Transactions List */}
          <div className="custom-card p-3.5">
            {filteredTransactions.length === 0 ? (
              <EmptyState 
                title={transactions.length === 0 ? "No transactions yet" : "No matching transactions"}
                message={
                  transactions.length === 0 
                    ? "Log your income and expenses to see them organized here."
                    : "No transactions match your current search and filter criteria. Try adjusting or resetting your filters."
                }
                actionText={transactions.length === 0 ? "Add First Transaction" : "Reset Filters"}
                actionLink={transactions.length === 0 ? "/add-transaction" : null}
              />
            ) : (
              <>
                {/* Desktop View */}
                <div className="d-none d-md-block">
                  <TransactionTable 
                    transactions={filteredTransactions}
                    onDeleteClick={(t) => setDeleteModalTxn(t)}
                  />
                </div>

                {/* Mobile View */}
                <div className="d-md-none">
                  {filteredTransactions.map(t => (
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

export default Transactions;
