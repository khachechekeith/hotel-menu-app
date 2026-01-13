import React from 'react';
import './PaymentFailedScreen.css';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';

const PaymentFailedScreen = ({ onNavigateToHome, onRetry }) => {
  return (
    <div 
      className="payment-failed-container"
      style={{ '--brand-color': RESTAURANT_CONFIG.branding.primary_color }}
    >
      
      {/* HEADER with Close Button */}
      <div className="pf-header">
        <button onClick={onNavigateToHome} className="pf-close-btn" aria-label="Close">
          {/* Close Icon: 16x16, Stroke 3 */}
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24" 
            strokeWidth={3} 
            stroke="currentColor" 
            className="pf-close-icon"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* CENTER CONTENT */}
      <div className="pf-content">
        <div className="pf-warning-icon-wrapper">
          {/* Warning Icon: 74x66.42, Stroke 4 */}
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24" 
            strokeWidth={4} 
            stroke="currentColor" 
            className="pf-warning-icon"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
          </svg>
        </div>

        <h2 className="pf-title">Payment Failed</h2>
        <p className="pf-subtitle">
          We couldn't process your payment. Please check your connection or try again.
        </p>
      </div>

      {/* FOOTER with Retry Button */}
      <div className="pf-footer">
        <button className="retry-btn" onClick={onRetry}>
          Retry Payment
        </button>
      </div>
    </div>
  );
};

export default PaymentFailedScreen;