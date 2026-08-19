import React from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency, formatDate } from '../utils/formatters';

const TransactionTable = ({ transactions = [], onDeleteClick }) => {
  return (
    <div className="table-responsive">
      <table className="table table-custom align-middle">
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Category</th>
            <th>Description</th>
            <th className="text-end">Amount</th>
            <th className="text-center" style={{ width: '110px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => {
            const isIncome = t.type === 'income';
            return (
              <tr key={t.id}>
                <td className="text-nowrap text-muted font-monospace small">
                  {formatDate(t.date)}
                </td>
                <td>
                  <span className={isIncome ? 'badge-income' : 'badge-expense'}>
                    <i className={`bi ${isIncome ? 'bi-arrow-down-left' : 'bi-arrow-up-right'} me-1`}></i>
                    {isIncome ? 'Income' : 'Expense'}
                  </span>
                </td>
                <td>
                  <span className="fw-medium small px-2.5 py-1 rounded-2 border" style={{ backgroundColor: 'var(--bg-card-elevated)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}>
                    {t.category}
                  </span>
                </td>
                <td className="text-light fw-medium" style={{ maxWidth: '240px' }}>
                  <div className="text-truncate">{t.description}</div>
                </td>
                <td className={`text-end font-monospace fs-6 ${isIncome ? 'text-income' : 'text-expense'}`}>
                  {isIncome ? '+' : '-'}{formatCurrency(t.amount)}
                </td>
                <td>
                  <div className="d-flex align-items-center justify-content-center gap-1.5">
                    <Link
                      to={`/edit-transaction/${t.id}`}
                      className="btn btn-sm btn-dark-surface text-primary p-1.5 rounded-2 d-flex align-items-center justify-content-center"
                      title="Edit Entry"
                      style={{ width: 32, height: 32 }}
                    >
                      <i className="bi bi-pencil-fill" style={{ fontSize: '0.8rem' }}></i>
                    </Link>
                    <button
                      className="btn btn-sm btn-dark-surface text-danger p-1.5 rounded-2 d-flex align-items-center justify-content-center"
                      onClick={() => onDeleteClick(t)}
                      title="Delete Entry"
                      style={{ width: 32, height: 32 }}
                    >
                      <i className="bi bi-trash-fill" style={{ fontSize: '0.8rem' }}></i>
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
