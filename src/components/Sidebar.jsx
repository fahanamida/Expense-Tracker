import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { getCurrentUser, logoutUser } from '../utils/localStorage';

const Sidebar = ({ isOpen, onCloseMobile }) => {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="d-md-none position-fixed top-0 start-0 w-100 h-100 bg-black opacity-75"
          style={{ zIndex: 1035 }}
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`sidebar ${isOpen ? 'show-mobile' : ''} ${isOpen ? 'position-fixed top-0 start-0 h-100' : 'd-none d-md-flex'}`}
        style={{
          zIndex: 1040,
          position: isOpen ? 'fixed' : 'relative',
          height: '100vh',
          top: 0,
          left: 0
        }}
      >
        {/* Header */}
        <div className="sidebar-header">
          <div className="sidebar-logo-icon">
            <i className="bi bi-wallet2"></i>
          </div>
          <div>
            <h1 className="sidebar-title">SpendSmart</h1>
            <span className="badge bg-primary-subtle text-primary border border-primary-subtle" style={{ fontSize: '0.65rem' }}>
              Personal Finance
            </span>
          </div>
          {isOpen && (
            <button 
              className="btn btn-link text-muted ms-auto d-md-none" 
              onClick={onCloseMobile}
              aria-label="Close Sidebar"
            >
              <i className="bi bi-x-lg fs-5"></i>
            </button>
          )}
        </div>

        {/* Menu Navigation */}
        <ul className="sidebar-menu">
          <li>
            <NavLink 
              to="/dashboard" 
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onCloseMobile}
            >
              <i className="bi bi-grid-1x2-fill"></i>
              <span>Dashboard</span>
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/transactions" 
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onCloseMobile}
            >
              <i className="bi bi-arrow-left-right"></i>
              <span>Transactions</span>
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/add-transaction" 
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onCloseMobile}
            >
              <i className="bi bi-plus-circle-fill"></i>
              <span>Add Transaction</span>
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/profile" 
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onCloseMobile}
            >
              <i className="bi bi-person-fill"></i>
              <span>Profile</span>
            </NavLink>
          </li>
        </ul>

        {/* User Card & Logout in Footer */}
        {currentUser && (
          <div className="sidebar-footer">
            <div className="sidebar-user-card mb-2">
              <div className="sidebar-avatar">
                {getInitials(currentUser.name)}
              </div>
              <div className="overflow-hidden">
                <div className="text-white fw-semibold text-truncate small">
                  {currentUser.name}
                </div>
                <div className="text-muted text-truncate" style={{ fontSize: '0.75rem' }}>
                  {currentUser.email}
                </div>
              </div>
            </div>
            <button 
              className="btn btn-outline-danger btn-sm w-100 d-flex align-items-center justify-content-center gap-2 rounded-3 py-2"
              onClick={handleLogout}
            >
              <i className="bi bi-box-arrow-right"></i>
              <span>Logout</span>
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
