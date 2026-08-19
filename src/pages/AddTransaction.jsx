import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import TransactionForm from '../components/TransactionForm';
import Toast from '../components/Toast';
import { getCurrentUser, addTransaction } from '../utils/localStorage';

const AddTransaction = () => {
  const navigate = useNavigate();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const currentUser = getCurrentUser();

  const handleSubmit = (formData) => {
    if (!currentUser) return;

    const result = addTransaction(currentUser.id, formData);
    if (result.success) {
      setToast({ type: 'success', message: 'Transaction recorded successfully!' });
      setTimeout(() => {
        navigate('/transactions');
      }, 500);
    } else {
      setToast({ type: 'error', message: result.message || 'Failed to save transaction.' });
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
          title="Add Transaction"
        />

        <div className="content-body">
          <div className="mb-4">
            <Link to="/transactions" className="text-muted small text-decoration-none d-inline-flex align-items-center gap-1 mb-2">
              <i className="bi bi-arrow-left"></i> Back to Transactions
            </Link>
            <h3 className="fw-bold text-white mb-1">New Entry</h3>
            <p className="text-muted small mb-0">
              Record a new income stream or expense transaction.
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-12 col-lg-8 col-xl-7">
              <div className="custom-card p-4">
                <TransactionForm 
                  onSubmit={handleSubmit}
                  submitText="Add Transaction"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};

export default AddTransaction;
