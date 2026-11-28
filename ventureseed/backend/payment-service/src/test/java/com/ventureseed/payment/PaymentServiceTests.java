package com.ventureseed.payment;

import com.ventureseed.payment.dto.PaymentResponse;
import com.ventureseed.payment.dto.ProcessPaymentRequest;
import com.ventureseed.payment.dto.RefundResponse;
import com.ventureseed.payment.entity.PaymentStatus;
import com.ventureseed.payment.service.PaymentService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@ActiveProfiles("test")
class PaymentServiceTests {

    @Autowired
    private PaymentService paymentService;

    @Test
    @DisplayName("Should successfully process simulated payment")
    void shouldProcessPayment() {
        ProcessPaymentRequest request = ProcessPaymentRequest.builder()
                .amount(new BigDecimal("2500.00"))
                .method("UPI")
                .campaignId("camp-101")
                .backerId("user-backer-1")
                .build();

        PaymentResponse response = paymentService.processPayment(request);

        assertNotNull(response);
        assertTrue(response.isSuccess());
        assertNotNull(response.getTransactionId());
        assertTrue(response.getTransactionId().startsWith("VS-PAY-"));
        assertEquals(PaymentStatus.SUCCESS, response.getStatus());
        assertEquals(new BigDecimal("2500.00"), response.getAmount());
        assertNotNull(response.getDisclaimer());
    }

    @Test
    @DisplayName("Should guarantee idempotency with identical key")
    void shouldGuaranteeIdempotency() {
        String idempotencyKey = "idemp-" + System.currentTimeMillis();

        ProcessPaymentRequest req1 = ProcessPaymentRequest.builder()
                .amount(new BigDecimal("1000.00"))
                .method("Card")
                .idempotencyKey(idempotencyKey)
                .build();
        PaymentResponse res1 = paymentService.processPayment(req1);

        ProcessPaymentRequest req2 = ProcessPaymentRequest.builder()
                .amount(new BigDecimal("1000.00"))
                .method("Card")
                .idempotencyKey(idempotencyKey)
                .build();
        PaymentResponse res2 = paymentService.processPayment(req2);

        assertEquals(res1.getTransactionId(), res2.getTransactionId());
    }

    @Test
    @DisplayName("Should lookup payment by reference")
    void shouldLookupByReference() {
        ProcessPaymentRequest req = ProcessPaymentRequest.builder()
                .amount(new BigDecimal("750.00"))
                .method("NetBanking")
                .build();
        PaymentResponse created = paymentService.processPayment(req);

        PaymentResponse found = paymentService.getPaymentByReference(created.getTransactionId());
        assertNotNull(found);
        assertEquals(created.getTransactionId(), found.getTransactionId());
    }
}
