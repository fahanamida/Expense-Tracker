import React from 'react';
import { formatCurrency } from '../utils/formatters';

const SummaryCard = ({ title, amount, type, icon, subtitle }) => {
  const isCount = type === 'count';

  const getTextClass = () => {
    switch (type) {
      case 'income':
        return 'text-income';
      case 'expense':
        return 'text-expense';
      case 'balance':
        return 'text-balance';
      case 'count':
        return 'text-count';
      default:
        return 'text-white';
    }
  };

  return (
    <div className={`summary-card ${type}`}>
      <div className="d-flex align-items-center justify-content-between">
        <div>
          <span className="text-secondary fw-semibold small text-uppercase tracking-wider d-block mb-1">
            {title}
          </span>
          <h3 className={`fw-bold mb-0 ${getTextClass()}`}>
            {isCount ? amount : formatCurrency(amount)}
          </h3>
          {subtitle && (
            <span className="text-muted extra-small mt-1.5 d-block" style={{ fontSize: '0.78rem' }}>
              {subtitle}
            </span>
          )}
        </div>
        <div className={`summary-icon-box ${type}`}>
          <i className={`bi ${icon}`}></i>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
