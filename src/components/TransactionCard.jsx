import React from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency, formatDate } from '../utils/formatters';

const TransactionCard = ({ transaction, onDeleteClick }) => {
  const isIncome = transaction.type === 'income';

  return (
    <div 
      className="card mb-2.5 rounded-3 border"
      style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
    >
      <div className="card-body p-3">
        <div className="d-flex align-items-center justify-content-between mb-2">
          <div className="d-flex align-items-center gap-2">
            <span className={isIncome ? 'badge-income' : 'badge-expense'}>
              <i className={`bi ${isIncome ? 'bi-arrow-down-left' : 'bi-arrow-up-right'} me-1`}></i>
              {isIncome ? 'Income' : 'Expense'}
            </span>
            <span 
              className="badge border fw-normal"
              style={{ backgroundColor: 'var(--bg-card-elevated)', color: 'var(--text-light)', borderColor: 'var(--border-color)' }}
            >
              {transaction.category}
            </span>
          </div>
          <div className={`fw-bold fs-5 ${isIncome ? 'text-income' : 'text-expense'}`}>
            {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
          </div>
        </div>

        <div className="fw-semibold text-white mb-1">
          {transaction.description}
        </div>

        <div className="d-flex align-items-center justify-content-between pt-2 border-top border-secondary-subtle mt-2">
          <span className="text-muted small font-monospace">
            <i className="bi bi-calendar3 me-1"></i>
            {formatDate(transaction.date)}
          </span>
          <div className="d-flex align-items-center gap-2">
            <Link
              to={`/edit-transaction/${transaction.id}`}
              className="btn btn-sm btn-outline-primary py-1 px-2.5 rounded-2 d-flex align-items-center gap-1"
            >
              <i className="bi bi-pencil"></i> Edit
            </Link>
            <button
              className="btn btn-sm btn-outline-danger py-1 px-2.5 rounded-2 d-flex align-items-center gap-1"
              onClick={() => onDeleteClick(transaction)}
            >
              <i className="bi bi-trash"></i> Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionCard;
