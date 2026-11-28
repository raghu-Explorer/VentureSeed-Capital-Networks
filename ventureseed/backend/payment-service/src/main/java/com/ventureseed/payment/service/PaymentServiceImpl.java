package com.ventureseed.payment.service;

import com.ventureseed.payment.dto.PaymentResponse;
import com.ventureseed.payment.dto.ProcessPaymentRequest;
import com.ventureseed.payment.dto.RefundResponse;
import com.ventureseed.payment.entity.Payment;
import com.ventureseed.payment.entity.PaymentStatus;
import com.ventureseed.payment.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.NoSuchElementException;
import java.util.Optional;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository paymentRepository;

    @Override
    @Transactional
    public PaymentResponse processPayment(ProcessPaymentRequest request) {
        // Idempotency check: return existing payment if key matched
        if (request.getIdempotencyKey() != null && !request.getIdempotencyKey().isBlank()) {
            Optional<Payment> existing = paymentRepository.findByIdempotencyKey(request.getIdempotencyKey());
            if (existing.isPresent()) {
                log.info("Idempotent payment match found for key: {}", request.getIdempotencyKey());
                return mapToResponse(existing.get());
            }
        }

        // Check forced failure test hook
        if (request.isForceFailure()) {
            log.warn("Simulated payment intentional failure triggered for amount: {}", request.getAmount());
            throw new IllegalStateException("Simulated bank gateway timeout. No funds were debited.");
        }

        String txId = "VS-PAY-" + Long.toString(System.currentTimeMillis(), 36).toUpperCase() + "-"
                + (int) (1000 + Math.random() * 9000);

        Payment payment = Payment.builder()
                .id(UUID.randomUUID().toString())
                .transactionId(txId)
                .contributionId(request.getContributionId())
                .campaignId(request.getCampaignId())
                .backerId(request.getBackerId())
                .amount(request.getAmount())
                .currency("INR")
                .method(request.getMethod())
                .status(PaymentStatus.SUCCESS)
                .idempotencyKey(request.getIdempotencyKey())
                .receiptUrl("/receipts/" + txId)
                .disclaimer("SIMULATED DEMO TRANSACTION — No real money was charged.")
                .build();

        Payment saved = paymentRepository.save(payment);
        log.info("Simulated payment processed successfully: {} for amount ₹{}", saved.getTransactionId(), saved.getAmount());

        return mapToResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public PaymentResponse getPaymentById(String id) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Payment record not found with id: " + id));
        return mapToResponse(payment);
    }

    @Override
    @Transactional(readOnly = true)
    public PaymentResponse getPaymentByReference(String reference) {
        Payment payment = paymentRepository.findByTransactionId(reference)
                .orElseThrow(() -> new NoSuchElementException("Payment not found with reference: " + reference));
        return mapToResponse(payment);
    }

    @Override
    @Transactional
    public RefundResponse refundPayment(String id) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Payment record not found for refund: " + id));

        if (payment.getStatus() == PaymentStatus.REFUNDED) {
            throw new IllegalStateException("Payment has already been refunded");
        }

        payment.setStatus(PaymentStatus.REFUNDED);
        paymentRepository.save(payment);

        log.info("Simulated refund processed for transaction: {}", payment.getTransactionId());

        return RefundResponse.builder()
                .transactionId(payment.getTransactionId())
                .status(PaymentStatus.REFUNDED)
                .refundedAmount(payment.getAmount())
                .timestamp(LocalDateTime.now())
                .message("Simulated refund completed. In a real environment, ₹" + payment.getAmount() + " would be credited to the original method.")
                .build();
    }

    private PaymentResponse mapToResponse(Payment payment) {
        return PaymentResponse.builder()
                .success(payment.getStatus() == PaymentStatus.SUCCESS)
                .transactionId(payment.getTransactionId())
                .status(payment.getStatus())
                .amount(payment.getAmount())
                .currency(payment.getCurrency())
                .method(payment.getMethod())
                .timestamp(payment.getCreatedAt() != null ? payment.getCreatedAt() : LocalDateTime.now())
                .receiptUrl(payment.getReceiptUrl())
                .disclaimer(payment.getDisclaimer())
                .build();
    }
}
