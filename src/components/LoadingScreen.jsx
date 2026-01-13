import React from 'react';
import './LoadingScreen.css';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';

const LoadingScreen = ({ text = "Loading..." }) => {
  return (
    <div 
      className="loading-overlay"
      style={{ '--brand-color': RESTAURANT_CONFIG.branding.primary_color }}
    >
      <div className="loading-content">
        <div className="loader"></div>
        <p className="loading-text">{text}</p>
      </div>
    </div>
  );
};

export default LoadingScreen;