import React, { useEffect } from 'react';
import './WelcomeScreen.css';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';

const WelcomeScreen = ({ onViewMenu }) => {
  // Prevent body scroll when component is mounted
  useEffect(() => {
    // Lock body scroll and position
    document.body.classList.add('welcome-active');
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
    document.body.style.height = '100vh';
    
    return () => {
      // Restore body scroll
      document.body.classList.remove('welcome-active');
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.height = '';
    };
  }, []);

  return (
    <div 
      className="welcome-screen"
      style={{ 
        '--brand-color': RESTAURANT_CONFIG.branding.primary_color,
        '--bg-image': `url(${RESTAURANT_CONFIG.restaurant_image_url})`
      }}
    >
      {/* Background overlay */}
      <div className="welcome-overlay"></div>

      {/* Content */}
      <div className="welcome-content">
        {/* Logo Container */}
        <div className="welcome-logo-container">
          <img 
            src={RESTAURANT_CONFIG.logo_url} 
            alt={`${RESTAURANT_CONFIG.name} Logo`}
            className="welcome-logo"
          />
        </div>

        {/* Text Group - Welcome + Slogan */}
        <div className="welcome-text-group">
          {/* Welcome Text */}
          <h1 className="welcome-title">Welcome</h1>

          {/* Restaurant Slogan */}
          <p className="welcome-slogan">{RESTAURANT_CONFIG.slogan}</p>
        </div>
      </div>

      {/* View Menu Button */}
      <button className="view-menu-btn" onClick={onViewMenu}>
        View Our Menu
      </button>
    </div>
  );
};

export default WelcomeScreen;