import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './CategoryPicker.css';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';

const CategoryPicker = ({ activeCategory, onSelectCategory }) => {
  const headerRef = useRef(null);
  const [isAtTop, setIsAtTop] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [wrapperClass, setWrapperClass] = useState('sticky-wrapper visible');
  
  // Trackers for scroll behavior
  const lastScrollY = useRef(0);
  const ticking = useRef(false);
  const lastDirection = useRef('up');

  useEffect(() => {
    const scrollContainer = document.querySelector('.app-container') || window;

    const handleScroll = () => {
      if (!ticking.current) {
        requestAnimationFrame(() => {
          const currentScrollY = scrollContainer === window 
            ? window.scrollY 
            : scrollContainer.scrollTop;

          // Always show when at the top
          if (currentScrollY <= 5) {
            setIsAtTop(true);
            setWrapperClass('sticky-wrapper visible');
            lastScrollY.current = 0;
            lastDirection.current = 'up';
            ticking.current = false;
            return;
          }

          setIsAtTop(false);
          
          // Calculate scroll direction
          const delta = currentScrollY - lastScrollY.current;
          
          // Only trigger on significant scroll (> 2px to prevent noise)
          if (Math.abs(delta) > 2) {
            const scrollDirection = delta > 0 ? 'down' : 'up';
            
            // Hide only if we've been scrolling down consistently
            if (scrollDirection === 'down' && lastDirection.current === 'down') {
              if (wrapperClass.includes('visible')) {
                setWrapperClass('sticky-wrapper hidden');
              }
            } 
            // Show immediately on any upward scroll
            else if (scrollDirection === 'up') {
              if (wrapperClass.includes('hidden')) {
                setWrapperClass('sticky-wrapper visible');
              }
              lastDirection.current = 'up';
            }
            
            // Update last direction
            if (scrollDirection === 'down') {
              lastDirection.current = 'down';
            }
          }

          lastScrollY.current = currentScrollY;
          ticking.current = false;
        });
        
        ticking.current = true;
      }
    };

    scrollContainer.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      scrollContainer.removeEventListener('scroll', handleScroll);
    };
  }, [wrapperClass]);

  const categories = [
    "Starters", "Main Courses", "Drinks", "Snacks", "Desserts"
  ];

  const handleCategoryClick = (category) => {
    onSelectCategory(category);
    const foodList = document.querySelector('.food-list');
    const appContainer = document.querySelector('.app-container');
    
    if (foodList && appContainer) {
      const foodListTop = foodList.offsetTop;
      appContainer.scrollTo({
        top: foodListTop - 95, 
        behavior: 'smooth'
      });
    }
  };

  return (
    <motion.div
      ref={headerRef}
      className={wrapperClass}
      
      // Padding and shadow animation using Framer Motion
      animate={{ 
        paddingTop: isAtTop ? '0px' : '16px',
        paddingBottom: isAtTop ? '0px' : '10px', 
        boxShadow: isAtTop ? 'none' : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
      }}
      transition={{
        duration: 0.2,
        ease: "linear"
      }}
      
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        width: '100%',
        backgroundColor: '#FAFAFA',
      }}
    >
      <div 
        className="category-scroll-container"
        style={{ '--brand-color': RESTAURANT_CONFIG.branding.primary_color }}
      >
        {categories.map((category) => (
          <motion.button
            key={category}
            className={`category-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => handleCategoryClick(category)}
            whileTap={{ scale: 0.95 }}
          >
            {category}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default CategoryPicker;