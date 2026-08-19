import React from 'react';
import { formatCurrency } from '../utils/formatters';

const ConfirmModal = ({ isOpen, onClose, onConfirm, transaction }) => {
  if (!isOpen || !transaction) return null;

  return (
    <div 
      className="modal fade show d-block" 
      tabIndex="-1" 
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.75)', backdropFilter: 'blur(4px)' }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div 
          className="modal-content border shadow-lg rounded-4 overflow-hidden"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color-strong)' }}
        >
          <div className="modal-body p-4 text-center">
            <div 
              className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
              style={{ width: 64, height: 64, backgroundColor: 'rgba(244, 63, 94, 0.15)', color: '#fb7185' }}
            >
              <i className="bi bi-exclamation-triangle-fill fs-2"></i>
            </div>
            
            <h4 className="fw-bold mb-2 text-white">Delete Transaction?</h4>
            <p className="text-muted small mb-3">
              Are you sure you want to permanently delete this entry? This action cannot be undone.
            </p>

            <div 
              className="p-3 rounded-3 text-start mb-4 border"
              style={{ backgroundColor: 'var(--bg-card-elevated)', borderColor: 'var(--border-color)' }}
            >
              <div className="d-flex justify-content-between mb-1">
                <span className="text-muted small">Description:</span>
                <span className="fw-semibold text-white small">{transaction.description}</span>
              </div>
              <div className="d-flex justify-content-between mb-1">
                <span className="text-muted small">Category:</span>
                <span className="badge border" style={{ backgroundColor: 'var(--bg-main)', color: 'var(--text-light)', borderColor: 'var(--border-color)' }}>
                  {transaction.category}
                </span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted small">Amount:</span>
                <span className={`fw-bold small ${transaction.type === 'income' ? 'text-income' : 'text-expense'}`}>
                  {formatCurrency(transaction.amount)}
                </span>
              </div>
            </div>

            <div className="d-flex gap-2">
              <button 
                type="button" 
                className="btn btn-dark-surface w-50 py-2 rounded-3 fw-semibold" 
                onClick={onClose}
              >
                Cancel
              </button>
              <button 
                type="button" 
                className="btn btn-danger w-50 py-2 rounded-3 fw-semibold shadow-sm" 
                onClick={onConfirm}
              >
                Delete Entry
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
