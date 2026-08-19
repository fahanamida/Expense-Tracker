import React, { useState, useEffect } from 'react';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../utils/formatters';

const TransactionForm = ({ 
  initialValues = null, 
  onSubmit, 
  submitText = 'Save Transaction',
  isEditing = false 
}) => {
  const todayStr = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    type: 'expense',
    amount: '',
    category: EXPENSE_CATEGORIES[0],
    description: '',
    date: todayStr
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValues) {
      setFormData({
        type: initialValues.type || 'expense',
        amount: initialValues.amount || '',
        category: initialValues.category || (initialValues.type === 'income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0]),
        description: initialValues.description || '',
        date: initialValues.date || todayStr
      });
    }
  }, [initialValues]);

  // When type changes, switch default category if needed
  const handleTypeChange = (newType) => {
    const defaultCat = newType === 'income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0];
    setFormData(prev => ({
      ...prev,
      type: newType,
      category: defaultCat
    }));
    if (errors.category) {
      setErrors(prev => ({ ...prev, category: null }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.amount || isNaN(formData.amount) || Number(formData.amount) <= 0) {
      newErrors.amount = 'Please enter a valid positive amount.';
    }

    if (!formData.category) {
      newErrors.category = 'Please select a category.';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Please enter a brief description.';
    }

    if (!formData.date) {
      newErrors.date = 'Please select a transaction date.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const categories = formData.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Type Toggle Buttons */}
      <div className="mb-4">
        <label className="form-label fw-semibold small text-muted text-uppercase d-block mb-2">
          Transaction Type
        </label>
        <div 
          className="btn-group w-100 rounded-3 overflow-hidden p-1 border" 
          style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-color)' }}
          role="group"
        >
          <button
            type="button"
            className={`btn btn-sm py-2 fw-semibold border-0 rounded-2 transition-all ${
              formData.type === 'expense'
                ? 'bg-danger text-white shadow-sm'
                : 'text-muted'
            }`}
            onClick={() => handleTypeChange('expense')}
          >
            <i className="bi bi-dash-circle me-1.5"></i> Expense (-)
          </button>
          <button
            type="button"
            className={`btn btn-sm py-2 fw-semibold border-0 rounded-2 transition-all ${
              formData.type === 'income'
                ? 'bg-success text-white shadow-sm'
                : 'text-muted'
            }`}
            onClick={() => handleTypeChange('income')}
          >
            <i className="bi bi-plus-circle me-1.5"></i> Income (+)
          </button>
        </div>
      </div>

      <div className="row g-3">
        {/* Amount */}
        <div className="col-md-6">
          <label htmlFor="amount" className="form-label fw-semibold small text-light">
            Amount ($) <span className="text-danger">*</span>
          </label>
          <div className="input-group">
            <span className="input-group-text auth-input-icon border-end-0 rounded-start-3">
              $
            </span>
            <input
              type="number"
              step="0.01"
              id="amount"
              name="amount"
              className={`form-control form-control-custom border-start-0 rounded-end-3 ${errors.amount ? 'is-invalid' : ''}`}
              placeholder="0.00"
              value={formData.amount}
              onChange={handleChange}
            />
          </div>
          {errors.amount && <div className="text-danger small mt-1">{errors.amount}</div>}
        </div>

        {/* Category */}
        <div className="col-md-6">
          <label htmlFor="category" className="form-label fw-semibold small text-light">
            Category <span className="text-danger">*</span>
          </label>
          <select
            id="category"
            name="category"
            className={`form-select form-select-custom ${errors.category ? 'is-invalid' : ''}`}
            value={formData.category}
            onChange={handleChange}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && <div className="text-danger small mt-1">{errors.category}</div>}
        </div>

        {/* Date */}
        <div className="col-md-6">
          <label htmlFor="date" className="form-label fw-semibold small text-light">
            Date <span className="text-danger">*</span>
          </label>
          <input
            type="date"
            id="date"
            name="date"
            className={`form-control form-control-custom ${errors.date ? 'is-invalid' : ''}`}
            value={formData.date}
            onChange={handleChange}
          />
          {errors.date && <div className="text-danger small mt-1">{errors.date}</div>}
        </div>

        {/* Description */}
        <div className="col-md-6">
          <label htmlFor="description" className="form-label fw-semibold small text-light">
            Description <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            id="description"
            name="description"
            className={`form-control form-control-custom ${errors.description ? 'is-invalid' : ''}`}
            placeholder="e.g. Grocery Shopping or Freelance Project"
            value={formData.description}
            onChange={handleChange}
          />
          {errors.description && <div className="text-danger small mt-1">{errors.description}</div>}
        </div>
      </div>

      <div className="mt-4 pt-2">
        <button type="submit" className="btn btn-primary-custom w-100 py-2.5 d-flex align-items-center justify-content-center gap-2">
          <i className={`bi ${isEditing ? 'bi-check-lg' : 'bi-plus-lg'}`}></i>
          <span>{submitText}</span>
        </button>
      </div>
    </form>
  );
};

export default TransactionForm;
