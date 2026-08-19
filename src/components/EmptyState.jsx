import React from 'react';
import { Link } from 'react-router-dom';

const EmptyState = ({ 
  title = "No transactions yet", 
  message = "Start tracking your income and expenses by adding your first transaction entry.",
  actionText = "Add Transaction",
  actionLink = "/add-transaction" 
}) => {
  return (
    <div className="text-center py-5 px-3 my-3">
      <div 
        className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
        style={{ width: 72, height: 72, backgroundColor: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa' }}
      >
        <i className="bi bi-wallet2 fs-1"></i>
      </div>
      <h4 className="fw-bold text-white mb-2">{title}</h4>
      <p className="text-muted small mx-auto mb-4" style={{ maxWidth: 400 }}>
        {message}
      </p>
      {actionText && actionLink && (
        <Link 
          to={actionLink} 
          className="btn btn-primary-custom d-inline-flex align-items-center gap-2"
        >
          <i className="bi bi-plus-lg"></i>
          <span>{actionText}</span>
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
