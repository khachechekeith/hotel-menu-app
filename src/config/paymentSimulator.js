// src/config/paymentSimulator.js
// Configure payment simulation behavior

export const PAYMENT_SIMULATOR = {
  // Set to 'success' or 'failed' to simulate payment outcome
  // 'random' will randomly succeed or fail
  mode: 'success', // Options: 'success', 'failed', 'random'
  
  // Delay in milliseconds before showing result (simulates processing time)
  processingDelay: 6000, // 2 seconds for payment processing
  
  // Random success probability (only used when mode is 'random')
  successProbability: 0.7, // 70% chance of success
};

/**
 * Simulate a payment
 * @returns {Promise<{success: boolean, message: string}>}
 */
export const simulatePayment = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let success = true;
      
      if (PAYMENT_SIMULATOR.mode === 'failed') {
        success = false;
      } else if (PAYMENT_SIMULATOR.mode === 'random') {
        success = Math.random() < PAYMENT_SIMULATOR.successProbability;
      }
      
      resolve({
        success,
        message: success 
          ? 'Payment processed successfully' 
          : 'Payment failed. Please try again.'
      });
    }, PAYMENT_SIMULATOR.processingDelay);
  });
};

export default PAYMENT_SIMULATOR;