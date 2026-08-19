import React, { useEffect } from 'react';

const Toast = ({ toast, onClose }) => {
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        onClose();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toast, onClose]);

  if (!toast) return null;

  const isSuccess = toast.type === 'success';

  return (
    <div className="toast-container-custom">
      <div className={`toast-custom ${isSuccess ? 'success' : 'error'}`}>
        <div className={`fs-5 ${isSuccess ? 'text-success' : 'text-danger'}`}>
          <i className={`bi ${isSuccess ? 'bi-check-circle-fill' : 'bi-exclamation-circle-fill'}`}></i>
        </div>
        <div className="flex-grow-1">
          <div className="fw-semibold text-white small">
            {isSuccess ? 'Success' : 'Attention'}
          </div>
          <div className="text-light extra-small" style={{ fontSize: '0.825rem' }}>
            {toast.message}
          </div>
        </div>
        <button 
          type="button" 
          className="btn-close btn-close-white ms-2" 
          style={{ fontSize: '0.75rem' }}
          onClick={onClose}
          aria-label="Close"
        />
      </div>
    </div>
  );
};

export default Toast;
