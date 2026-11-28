import apiClient, { IS_DEMO_MODE } from './api';

export const paymentService = {
  /**
   * Process simulated payment transaction for demonstration
   * NOTE: No real monetary transactions or banking APIs are invoked.
   */
  processSimulatedPayment: async (paymentDetails) => {
    if (!IS_DEMO_MODE) {
      try {
        const response = await apiClient.post('/api/payments/process', paymentDetails);
        return response.data;
      } catch (err) {
        console.warn('Backend payment endpoint unreachable, running simulated test gateway:', err.message);
      }
    }

    // Simulate payment gateway delay (e.g. Razorpay/UPI processing screen)
    await new Promise((resolve) => setTimeout(resolve, 1200));

    // Simulated transaction verification
    const isSuccess = Math.random() > 0.02; // 98% simulated success rate

    if (!isSuccess) {
      throw new Error('Simulated gateway timeout: Please retry with another test method.');
    }

    return {
      success: true,
      transactionId: `VS-PAY-${Date.now().toString(36).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'SUCCESS',
      amount: paymentDetails.amount,
      currency: 'INR',
      method: paymentDetails.method || 'UPI',
      timestamp: new Date().toISOString(),
      receiptUrl: `#receipt-${Date.now()}`,
      disclaimer: 'SIMULATED DEMO TRANSACTION — No real money was charged.'
    };
  },

  /**
   * Get supported payment options for India (UPI, NetBanking, Debit/Credit Card)
   */
  getPaymentMethods: () => [
    { id: 'upi', name: 'UPI (GPay / PhonePe / Paytm / BHIM)', badge: 'Instant' },
    { id: 'netbanking', name: 'Net Banking (All Major Indian Banks)', badge: 'Verified' },
    { id: 'card', name: 'Debit / Credit Card (Visa, RuPay, Mastercard)', badge: 'Secure' },
  ]
};
