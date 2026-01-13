// src/components/FoodCard.jsx - Perfect Center Merge (Smoother) with Max Servings
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './FoodCard.css';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';

const FoodCard = ({ data, quantity, onUpdateQuantity }) => {
  const isAvailable = data.is_available !== false;
  const maxServings = data.available_servings || 999; // Default to 999 if not set
  const isAtMax = quantity >= maxServings;
  
  const handleAdd = () => {
    if (isAvailable) onUpdateQuantity(1);
  };
  
  const handleInc = () => {
    if (!isAtMax) {
      onUpdateQuantity(quantity + 1);
    }
  };
  
  const handleDec = () => {
    if (quantity > 1) onUpdateQuantity(quantity - 1);
  };
  
  const handleRemove = () => onUpdateQuantity(0);

  return (
    <div 
      className="food-card"
      style={{ '--brand-color': RESTAURANT_CONFIG.branding.primary_color }}
    >
      <img src={data.image} alt={data.name} className="card-image" />
      
      <div className="card-content">
        <h3 className="card-title">{data.name}</h3>
        <p className="card-desc">{data.description}</p>

        <div className="action-btn-container">
          <AnimatePresence mode="wait">
            {quantity === 0 ? (
              /* --- STATE 1: Add to Order Button --- */
              <motion.button 
                key="add-btn"
                className={`add-btn ${!isAvailable ? 'unavailable' : ''}`}
                onClick={handleAdd}
                disabled={!isAvailable}
                initial={{ 
                  scaleX: 0.95,
                  transformOrigin: "center"
                }}
                animate={{ 
                  scaleX: 1,
                  transition: {
                    duration: 0.3,      // Fast but not instant
                    ease: [0.34, 1.56, 0.64, 1] // Soft bubble ease
                  }
                }}
                exit={{ 
                  scaleX: 0.95,
                  transition: { 
                    duration: 0.25,     // Slightly faster out
                    ease: [0.4, 0, 0.2, 1] // Smooth ease out
                  }
                }}
              >
                <motion.div 
                  className="add-btn-text"
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: 1,
                    transition: { duration: 0.1, delay: 0.15 }
                  }}
                  exit={{ 
                    opacity: 0,
                    transition: { duration: 0.1 }
                  }}
                >
                  {isAvailable ? (
                    <>
                      <span>Add to Order</span>
                      <div className="btn-divider"></div>
                      <div style={{ display: 'flex', alignItems: 'baseline' }}>
                        <span className="currency-superscript">Ksh</span>
                        <span>{data.price}</span>
                      </div>
                    </>
                  ) : (
                    <span>Currently Unavailable</span>
                  )}
                </motion.div>
              </motion.button>
            ) : (
              /* --- STATE 2: Cell Division - Two Pieces --- */
              <motion.div 
                className="active-group"
                key="active-group"
                initial={{ 
                  scaleX: 0.95,
                  transformOrigin: "center"
                }}
                animate={{ 
                  scaleX: 1,
                  transition: {
                    duration: 0.3,      // Soft and fluid
                    ease: [0.34, 1.56, 0.64, 1] // Bubble ease
                  }
                }}
                exit={{ 
                  scaleX: 0.95,
                  transition: {
                    duration: 0.25,     // Quick but smooth
                    ease: [0.4, 0, 0.2, 1]
                  }
                }}
              >
                {/* LEFT PIECE: Amount Picker */}
                <motion.div 
                  className="amount-picker"
                  initial={{ 
                    width: 142,
                    x: 0 
                  }}
                  animate={{ 
                    width: 142,
                    x: 0
                  }}
                  exit={{ 
                    width: 142,
                    x: 0
                  }}
                >
                  {/* Icons wrapper */}
                  <motion.div 
                    style={{ 
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      width: '100%'
                    }}
                    exit={{ 
                      opacity: 0,
                      transition: {
                        duration: 0.1,
                        ease: "easeIn"
                      }
                    }}
                  >
                    {/* Minus Icon */}
                    <div className="icon-minus" onClick={handleDec}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 12H18" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>

                    {/* Number or "max" */}
                    <motion.span 
                      className="picker-text"
                      key={isAtMax ? 'max' : quantity}
                      initial={{ y: -10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {isAtMax ? 'max' : quantity.toString().padStart(2, '0')}
                    </motion.span>

                    {/* Plus Icon - Disabled at max */}
                    <div 
                      className={`icon-plus ${isAtMax ? 'disabled' : ''}`}
                      onClick={handleInc}
                      style={{ 
                        opacity: isAtMax ? 0.5 : 1,
                        cursor: isAtMax ? 'not-allowed' : 'pointer'
                      }}
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 6V18M18 12H6" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </motion.div>
                </motion.div>

                {/* RIGHT PIECE: Bin Button */}
                <motion.button 
                  className="bin-btn" 
                  onClick={handleRemove}
                  initial={{ 
                    scale: 0,
                    x: -70,
                    opacity: 0
                  }}
                  animate={{ 
                    scale: 1,
                    x: 0,
                    opacity: 1,
                    transition: {
                      duration: 0.3,      // Soft bubble
                      ease: [0.34, 1.56, 0.64, 1]
                    }
                  }}
                  exit={{ 
                    scale: 0,
                    x: -70,
                    opacity: 0,
                    transition: {
                      duration: 0.25,     // Smooth out
                      ease: [0.4, 0, 0.2, 1]
                    }
                  }}
                >
                  {/* Bin Icon */}
                  <motion.svg 
                    width="16" 
                    height="19" 
                    viewBox="0 0 16 19" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                    exit={{ 
                      opacity: 0,
                      transition: {
                        duration: 0.1,
                        ease: "easeIn"
                      }
                    }}
                  >
                    <path 
                      d="M1 4.727h14M12.333 4.727v9.456a1.182 1.182 0 0 1-1.166 1.182H4.833a1.182 1.182 0 0 1-1.166-1.182V4.727m1.75 0V3.545a1.182 1.182 0 0 1 1.166-1.181h2.834a1.182 1.182 0 0 1 1.166 1.181v1.182M6.583 8.273v3.545M9.417 8.273v3.545" 
                      stroke="white" 
                      strokeWidth="1.5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                    />
                  </motion.svg>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;