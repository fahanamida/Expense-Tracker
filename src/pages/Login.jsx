import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { loginUser } from '../utils/localStorage';
import Toast from '../components/Toast';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({ 
    email: location.state?.registeredEmail || '', 
    password: '' 
  });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(
    location.state?.message ? { type: 'success', message: location.state.message } : null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (location.state?.registeredEmail) {
      setFormData(prev => ({ ...prev, email: location.state.registeredEmail }));
    }
  }, [location.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    const result = loginUser(formData.email, formData.password);

    if (result.success) {
      setToast({ type: 'success', message: 'Logged in successfully! Redirecting...' });
      setTimeout(() => {
        navigate('/dashboard');
      }, 500);
    } else {
      setIsSubmitting(false);
      setToast({ type: 'error', message: result.message || 'Invalid login credentials.' });
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header-icon">
          <i className="bi bi-wallet2"></i>
        </div>
        
        <h3 className="text-center fw-bold mb-1 text-white">Welcome Back</h3>
        <p className="text-center text-muted small mb-3">
          Sign in to access your personal expense dashboard
        </p>

        <form onSubmit={handleSubmit} noValidate>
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
          <div className="mb-4">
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
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
            {errors.password && <div className="text-danger small mt-1">{errors.password}</div>}
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className="btn btn-primary-custom w-100 py-2.5 rounded-3 mb-3 fw-bold"
          >
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="text-center pt-2 border-top border-secondary-subtle">
          <p className="small text-muted mb-0">
            Don't have an account yet?{' '}
            <Link to="/register" className="text-primary fw-semibold text-decoration-none">
              Register Now
            </Link>
          </p>
        </div>
      </div>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};

export default Login;
