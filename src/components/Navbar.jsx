import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCurrentUser, logoutUser } from '../utils/localStorage';

const Navbar = ({ onToggleSidebar, title = 'Dashboard' }) => {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <header className="top-navbar">
      <div className="d-flex align-items-center gap-3">
        {/* Mobile menu trigger */}
        <button 
          className="btn btn-dark-surface d-md-none rounded-3 p-2 d-flex align-items-center"
          onClick={onToggleSidebar}
          aria-label="Toggle Mobile Menu"
        >
          <i className="bi bi-list fs-5"></i>
        </button>
        <h2 className="fs-5 mb-0 fw-bold text-white">{title}</h2>
      </div>

      <div className="d-flex align-items-center gap-3">
        {/* Quick Add Transaction Button */}
        <Link 
          to="/add-transaction" 
          className="btn btn-primary-custom btn-sm d-none d-sm-flex align-items-center gap-2"
        >
          <i className="bi bi-plus-lg"></i>
          <span>New Entry</span>
        </Link>

        {/* User Badge */}
        {currentUser && (
          <div className="dropdown">
            <button 
              className="btn btn-dark-surface rounded-pill px-3 py-1.5 d-flex align-items-center gap-2 dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <div 
                className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold"
                style={{ width: '28px', height: '28px', fontSize: '0.8rem' }}
              >
                {currentUser.name ? currentUser.name[0].toUpperCase() : 'U'}
              </div>
              <span className="d-none d-md-inline small fw-semibold text-light">
                {currentUser.name}
              </span>
            </button>
            <ul className="dropdown-menu dropdown-menu-end dropdown-menu-dark-custom p-1.5 mt-2">
              <li className="px-3 py-2 border-bottom border-secondary-subtle">
                <div className="fw-semibold small text-white">{currentUser.name}</div>
                <div className="text-muted text-truncate" style={{ fontSize: '0.75rem' }}>{currentUser.email}</div>
              </li>
              <li>
                <Link className="dropdown-item py-2 small d-flex align-items-center gap-2 rounded-2 mt-1" to="/profile">
                  <i className="bi bi-person text-muted"></i> Profile Settings
                </Link>
              </li>
              <li>
                <Link className="dropdown-item py-2 small d-flex align-items-center gap-2 rounded-2" to="/transactions">
                  <i className="bi bi-list-ul text-muted"></i> All Transactions
                </Link>
              </li>
              <li><hr className="dropdown-divider my-1 border-secondary-subtle" /></li>
              <li>
                <button 
                  className="dropdown-item py-2 small text-danger d-flex align-items-center gap-2 rounded-2"
                  onClick={handleLogout}
                >
                  <i className="bi bi-box-arrow-right"></i> Log out
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
