package com.ventureseed.payment.service;

import com.ventureseed.payment.dto.PaymentResponse;
import com.ventureseed.payment.dto.ProcessPaymentRequest;
import com.ventureseed.payment.dto.RefundResponse;

public interface PaymentService {
    PaymentResponse processPayment(ProcessPaymentRequest request);
    PaymentResponse getPaymentById(String id);
    PaymentResponse getPaymentByReference(String reference);
    RefundResponse refundPayment(String id);
}
