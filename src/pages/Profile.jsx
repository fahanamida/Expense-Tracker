import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Toast from '../components/Toast';
import { 
  getCurrentUser, 
  updateCurrentUserProfile, 
  getUserTransactions,
  clearUserTransactions 
} from '../utils/localStorage';
import { calculateTotalIncome, calculateTotalExpenses } from '../utils/calculations';
import { formatCurrency } from '../utils/formatters';

const Profile = () => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [user, setUser] = useState(getCurrentUser());
  const [nameInput, setNameInput] = useState(user?.name || '');
  const [transactions, setTransactions] = useState([]);
  const [toast, setToast] = useState(null);

  const loadData = () => {
    const current = getCurrentUser();
    setUser(current);
    if (current) {
      setNameInput(current.name);
      setTransactions(getUserTransactions(current.id));
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const totalIncome = useMemo(() => calculateTotalIncome(transactions), [transactions]);
  const totalExpense = useMemo(() => calculateTotalExpenses(transactions), [transactions]);
  const count = transactions.length;

  const handleUpdateName = (e) => {
    e.preventDefault();
    if (!nameInput.trim()) {
      setToast({ type: 'error', message: 'Name cannot be empty.' });
      return;
    }

    const success = updateCurrentUserProfile(nameInput.trim());
    if (success) {
      setToast({ type: 'success', message: 'Profile name updated successfully!' });
      loadData();
    } else {
      setToast({ type: 'error', message: 'Failed to update profile.' });
    }
  };

  const handleClearAllData = () => {
    if (user && window.confirm('Are you sure you want to permanently clear all your transaction entries?')) {
      clearUserTransactions(user.id);
      loadData();
      setToast({ type: 'success', message: 'All transaction records cleared.' });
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
          title="User Profile"
        />

        <div className="content-body">
          <div className="mb-4">
            <h3 className="fw-bold text-white mb-1">Account Overview</h3>
            <p className="text-muted small mb-0">
              Manage your profile details and review overall lifetime activity statistics.
            </p>
          </div>

          <div className="row g-4">
            {/* Left Card: Profile & Name Update */}
            <div className="col-12 col-lg-5">
              <div className="custom-card p-4 text-center mb-4">
                <div 
                  className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 shadow-md fw-bold"
                  style={{ width: 80, height: 80, fontSize: '2rem' }}
                >
                  {user?.name ? user.name[0].toUpperCase() : 'U'}
                </div>
                <h4 className="fw-bold text-white mb-1">{user?.name}</h4>
                <p className="text-muted small mb-3">{user?.email}</p>
                <span className="badge bg-success-subtle text-success border border-success-subtle px-3 py-1.5 rounded-pill">
                  <i className="bi bi-shield-check me-1"></i> Account Active
                </span>
              </div>

              {/* Edit Profile Form */}
              <div className="custom-card p-4">
                <h5 className="fs-6 fw-bold mb-3 border-bottom border-secondary-subtle pb-2 text-white">Edit Display Name</h5>
                <form onSubmit={handleUpdateName}>
                  <div className="mb-3">
                    <label htmlFor="nameInput" className="form-label fw-semibold small text-light">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="nameInput"
                      className="form-control form-control-custom"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary-custom w-100 py-2 btn-sm rounded-3">
                    Save Changes
                  </button>
                </form>
              </div>
            </div>

            {/* Right Card: Financial Activity Summary & Reset Controls */}
            <div className="col-12 col-lg-7">
              <div className="custom-card p-4 mb-4">
                <h5 className="fs-6 fw-bold mb-3 border-bottom border-secondary-subtle pb-2 text-white">
                  Lifetime Activity Statistics
                </h5>
                
                <div className="row g-3 mb-4">
                  <div className="col-12 col-sm-4">
                    <div 
                      className="p-3 rounded-3 border"
                      style={{ backgroundColor: 'var(--bg-card-elevated)', borderColor: 'var(--border-color)' }}
                    >
                      <span className="text-muted extra-small text-uppercase d-block mb-1">
                        Transactions
                      </span>
                      <h4 className="fw-bold text-white mb-0">{count}</h4>
                    </div>
                  </div>
                  <div className="col-12 col-sm-4">
                    <div 
                      className="p-3 rounded-3 border"
                      style={{ backgroundColor: 'var(--bg-card-elevated)', borderColor: 'var(--border-color)' }}
                    >
                      <span className="text-muted extra-small text-uppercase d-block mb-1">
                        Total Income
                      </span>
                      <h4 className="fw-bold text-income mb-0">{formatCurrency(totalIncome)}</h4>
                    </div>
                  </div>
                  <div className="col-12 col-sm-4">
                    <div 
                      className="p-3 rounded-3 border"
                      style={{ backgroundColor: 'var(--bg-card-elevated)', borderColor: 'var(--border-color)' }}
                    >
                      <span className="text-muted extra-small text-uppercase d-block mb-1">
                        Total Expenses
                      </span>
                      <h4 className="fw-bold text-expense mb-0">{formatCurrency(totalExpense)}</h4>
                    </div>
                  </div>
                </div>

                {/* Storage Info */}
                <div 
                  className="p-3 rounded-3 border small mb-0"
                  style={{ backgroundColor: 'rgba(59, 130, 246, 0.08)', borderColor: 'rgba(59, 130, 246, 0.25)', color: '#93c5fd' }}
                >
                  <i className="bi bi-info-circle-fill me-2"></i>
                  Account records and financial transactions for <strong>{user?.email}</strong> are stored strictly isolated under your user ID in browser local storage.
                </div>
              </div>

              {/* Data Clear Card */}
              <div className="custom-card p-4">
                <h5 className="fs-6 fw-bold mb-2 border-bottom border-secondary-subtle pb-2 text-white">Data Management</h5>
                <p className="text-muted small mb-3">
                  Need to clear your recorded income and expense transactions?
                </p>
                <div>
                  <button 
                    className="btn btn-outline-danger btn-sm rounded-3 py-2 px-3 d-flex align-items-center gap-2"
                    onClick={handleClearAllData}
                  >
                    <i className="bi bi-trash"></i> Clear All My Transactions
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};

export default Profile;
