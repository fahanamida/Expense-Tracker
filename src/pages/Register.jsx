import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../utils/localStorage';
import Toast from '../components/Toast';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long.';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password.';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    const result = registerUser({
      name: formData.name,
      email: formData.email,
      password: formData.password
    });

    if (result.success) {
      setToast({ 
        type: 'success', 
        message: 'Account registered successfully! Redirecting to login...' 
      });
      setTimeout(() => {
        navigate('/login', { 
          state: { registeredEmail: formData.email, message: 'Registration complete! Please sign in.' } 
        });
      }, 1200);
    } else {
      setIsSubmitting(false);
      setToast({ type: 'error', message: result.message || 'Registration failed.' });
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header-icon">
          <i className="bi bi-person-plus-fill"></i>
        </div>

        <h3 className="text-center fw-bold mb-1 text-white">Create Account</h3>
        <p className="text-center text-muted small mb-3">
          Join SpendSmart to track your finances effortlessly
        </p>
        <form onSubmit={handleSubmit} noValidate>
          {/* Full Name */}
          <div className="mb-3">
            <label htmlFor="name" className="form-label fw-semibold small text-light">
              Full Name
            </label>
            <div className="input-group">
              <span className="input-group-text auth-input-icon border-end-0 rounded-start-3">
                <i className="bi bi-person"></i>
              </span>
              <input
                type="text"
                id="name"
                name="name"
                className={`form-control form-control-custom border-start-0 rounded-end-3 ${errors.name ? 'is-invalid' : ''}`}
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            {errors.name && <div className="text-danger small mt-1">{errors.name}</div>}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold small text-light">
              Email Address
            </label>
            <div className="input-group">
              <span className="input-group-text auth-input-icon border-end-0 rounded-start-3">
                <i className="bi bi-envelope"></i>
              </span>
              <input
                type="email"
                id="email"
                name="email"
                className={`form-control form-control-custom border-start-0 rounded-end-3 ${errors.email ? 'is-invalid' : ''}`}
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            {errors.email && <div className="text-danger small mt-1">{errors.email}</div>}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold small text-light">
              Password
            </label>
            <div className="input-group">
              <span className="input-group-text auth-input-icon border-end-0 rounded-start-3">
                <i className="bi bi-lock"></i>
              </span>
              <input
                type="password"
                id="password"
                name="password"
                className={`form-control form-control-custom border-start-0 rounded-end-3 ${errors.password ? 'is-invalid' : ''}`}
                placeholder="At least 6 characters"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
            {errors.password && <div className="text-danger small mt-1">{errors.password}</div>}
          </div>

          {/* Confirm Password */}
          <div className="mb-4">
            <label htmlFor="confirmPassword" className="form-label fw-semibold small text-light">
              Confirm Password
            </label>
            <div className="input-group">
              <span className="input-group-text auth-input-icon border-end-0 rounded-start-3">
                <i className="bi bi-check-circle"></i>
              </span>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                className={`form-control form-control-custom border-start-0 rounded-end-3 ${errors.confirmPassword ? 'is-invalid' : ''}`}
                placeholder="Repeat password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>
            {errors.confirmPassword && <div className="text-danger small mt-1">{errors.confirmPassword}</div>}
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className="btn btn-primary-custom w-100 py-2.5 rounded-3 mb-3 fw-bold"
          >
            {isSubmitting ? 'Registering...' : 'Register Account'}
          </button>
        </form>

        <div className="text-center pt-2 border-top border-secondary-subtle">
          <p className="small text-muted mb-0">
            Already have an account?{' '}
            <Link to="/login" className="text-primary fw-semibold text-decoration-none">
              Sign In
            </Link>
          </p>
        </div>
      </div>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};

export default Register;
