import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import TransactionForm from '../components/TransactionForm';
import Toast from '../components/Toast';
import { getCurrentUser, getTransactionById, updateTransaction } from '../utils/localStorage';

const EditTransaction = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [transaction, setTransaction] = useState(null);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);

  const currentUser = getCurrentUser();

  useEffect(() => {
    if (currentUser && id) {
      const txn = getTransactionById(currentUser.id, id);
      if (txn) {
        setTransaction(txn);
      } else {
        setToast({ type: 'error', message: 'Transaction not found.' });
      }
      setLoading(false);
    }
  }, [id]);

  const handleSubmit = (formData) => {
    if (!currentUser || !id) return;

    const result = updateTransaction(currentUser.id, id, formData);
    if (result.success) {
      setToast({ type: 'success', message: 'Transaction updated successfully!' });
      setTimeout(() => {
        navigate('/transactions');
      }, 500);
    } else {
      setToast({ type: 'error', message: result.message || 'Failed to update transaction.' });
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
          title="Edit Transaction"
        />

        <div className="content-body">
          <div className="mb-4">
            <Link to="/transactions" className="text-muted small text-decoration-none d-inline-flex align-items-center gap-1 mb-2">
              <i className="bi bi-arrow-left"></i> Back to Transactions
            </Link>
            <h3 className="fw-bold text-white mb-1">Edit Entry</h3>
            <p className="text-muted small mb-0">
              Update the details of your logged transaction.
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-12 col-lg-8 col-xl-7">
              <div className="custom-card p-4">
                {loading ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                ) : !transaction ? (
                  <div className="text-center py-5 text-muted">
                    <i className="bi bi-exclamation-triangle fs-1 text-warning d-block mb-2"></i>
                    <h5 className="text-white">Transaction Not Found</h5>
                    <p className="small mb-3">The transaction record you are attempting to edit does not exist.</p>
                    <Link to="/transactions" className="btn btn-primary-custom btn-sm">
                      Return to Transactions
                    </Link>
                  </div>
                ) : (
                  <TransactionForm 
                    initialValues={transaction}
                    onSubmit={handleSubmit}
                    submitText="Update Transaction"
                    isEditing={true}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};

export default EditTransaction;
