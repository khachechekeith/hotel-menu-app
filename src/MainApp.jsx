// MainApp.jsx - Main wrapper with screen navigation and loading states
import React, { useState, useMemo, useEffect } from 'react';
import WelcomeScreen from './screens/WelcomeScreen';
import MenuScreen from './screens/MenuScreen';
import ReviewOrderScreen from './screens/ReviewOrderScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import PaymentFailedScreen from './screens/PaymentFailedScreen';
import OrderReceivedScreen from './screens/OrderReceivedScreen';
import LoadingScreen from './components/LoadingScreen';
import { MENU_ITEMS } from './data/mockData';
import { simulatePayment, PAYMENT_SIMULATOR } from './config/paymentSimulator';

function MainApp() {
  const [currentScreen, setCurrentScreen] = useState('welcome'); // Start with welcome screen
  const [cart, setCart] = useState({});
  const [isLoading, setIsLoading] = useState(true); // Initial loading
  const [loadingText, setLoadingText] = useState('Loading...');

  // Initial app loading (using simulator config)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, PAYMENT_SIMULATOR.initialLoadDelay);

    return () => clearTimeout(timer);
  }, []);

  // Calculate total items and amount
  const { itemCount, totalAmount, totalWithTax } = useMemo(() => {
    let count = 0;
    let amount = 0;

    Object.entries(cart).forEach(([itemId, quantity]) => {
      if (quantity > 0) {
        count += quantity;
        const item = MENU_ITEMS.find(i => i.id === parseInt(itemId));
        if (item) {
          amount += parseInt(item.price) * quantity;
        }
      }
    });

    const tax = Math.round(amount * 0.03); // 3% tax
    const total = amount + tax;

    return { itemCount: count, totalAmount: amount, totalWithTax: total };
  }, [cart]);

  // Convert cart object to array for ReviewOrder
  const getCartItems = () => {
    return Object.entries(cart)
      .filter(([itemId, quantity]) => quantity > 0)
      .map(([itemId, quantity]) => {
        const item = MENU_ITEMS.find(i => i.id === parseInt(itemId));
        return {
          ...item,
          quantity
        };
      });
  };

  // Navigate to review screen
  const handleCheckout = () => {
    if (itemCount > 0) {
      setCurrentScreen('review');
    }
  };

  // Go back to menu from review
  const handleBackToMenu = () => {
    setCurrentScreen('menu');
  };

  // Go back to review from checkout
  const handleBackToReview = () => {
    setCurrentScreen('review');
  };

  // Navigate to checkout screen (from Pay Now button)
  const handlePayNowFromReview = () => {
    setCurrentScreen('checkout');
  };

  // Handle Pay After Meal
  const handlePayAfterMeal = () => {
    setCurrentScreen('order-received');
  };

  // Handle payment completion from checkout screen
  const handlePaymentComplete = async (paymentData) => {
    // Show loading overlay during payment processing
    setLoadingText('Processing Payment...');
    setIsLoading(true);

    // Use payment simulator (uses configured delay)
    const result = await simulatePayment();
    
    setIsLoading(false);
    
    if (result.success) {
      console.log('Payment completed:', paymentData);
      setCurrentScreen('order-received');
    } else {
      console.log('Payment failed');
      setCurrentScreen('payment-failed');
    }
  };

  // Handle payment failure (for manual testing)
  const handlePaymentFail = async () => {
    // Show loading overlay during payment processing
    setLoadingText('Processing Payment...');
    setIsLoading(true);

    // Use payment simulator (uses configured delay)
    await simulatePayment();
    
    setIsLoading(false);
    console.log('Payment failed');
    setCurrentScreen('payment-failed');
  };

  // Final Step: Close the Success Screen and return to Menu
  const handleFinishOrder = () => {
    setCart({}); // Clear the cart
    setCurrentScreen('menu');
  };

  // Update quantity from ReviewOrder screen
  const handleQuantityUpdate = (itemId, newQuantity) => {
    if (newQuantity === 0) {
      const newCart = { ...cart };
      delete newCart[itemId];
      setCart(newCart);
    } else {
      setCart(prev => ({
        ...prev,
        [itemId]: newQuantity
      }));
    }
  };

  // Handle item card click - navigate back to menu with item's category
  const handleItemClick = (item) => {
    setCurrentScreen('menu');
    sessionStorage.setItem('scrollToItem', item.id);
    sessionStorage.setItem('activeCategory', item.category);
  };

  // Handle view menu from welcome screen
  const handleViewMenu = () => {
    setCurrentScreen('menu');
  };

  return (
    <>
      {/* Loading Overlay - Shows on top of everything */}
      {isLoading && <LoadingScreen text={loadingText} />}

      {currentScreen === 'welcome' && (
        <WelcomeScreen onViewMenu={handleViewMenu} />
      )}

      {currentScreen === 'menu' && (
        <MenuScreen 
          cart={cart} 
          setCart={setCart}
          itemCount={itemCount}
          totalAmount={totalAmount}
          onCheckout={handleCheckout}
        />
      )}
      
      {currentScreen === 'review' && (
        <ReviewOrderScreen 
          cartItems={getCartItems()}
          onBack={handleBackToMenu}
          onPayNow={handlePayNowFromReview}
          onPayAfterMeal={handlePayAfterMeal}
          onQuantityUpdate={handleQuantityUpdate}
          onItemClick={handleItemClick}
        />
      )}

      {currentScreen === 'checkout' && (
        <CheckoutScreen 
          totalAmount={totalWithTax}
          onBack={handleBackToReview}
          onPaymentComplete={handlePaymentComplete}
          onPaymentFail={handlePaymentFail}
        />
      )}

      {currentScreen === 'payment-failed' && (
        <PaymentFailedScreen 
          onNavigateToHome={() => setCurrentScreen('menu')}
          onRetry={() => setCurrentScreen('checkout')}
        />
      )}

      {currentScreen === 'order-received' && (
        <OrderReceivedScreen 
          cartItems={getCartItems()}
          totalAmount={totalWithTax}
          onBackToMenu={handleFinishOrder}
        />
      )}
    </>
  );
}

export default MainApp;