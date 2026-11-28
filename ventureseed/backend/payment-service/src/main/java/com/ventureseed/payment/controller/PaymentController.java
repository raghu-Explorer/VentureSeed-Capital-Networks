package com.ventureseed.payment.controller;

import com.ventureseed.payment.dto.PaymentResponse;
import com.ventureseed.payment.dto.ProcessPaymentRequest;
import com.ventureseed.payment.dto.RefundResponse;
import com.ventureseed.payment.service.PaymentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@Tag(name = "Payments", description = "Simulated payment provider and refund management APIs")
public class PaymentController {

    private final PaymentService paymentService;

    @Value("${internal.secret:ventureseedInternalServiceSecret2026}")
    private String internalSecret;

    @PostMapping({"/payments", "/api/payments", "/payments/process", "/api/payments/process"})
    @Operation(summary = "Process simulated payment transaction")
    public ResponseEntity<PaymentResponse> processPayment(
            @Valid @RequestBody ProcessPaymentRequest request,
            @RequestHeader(value = "X-User-ID", required = false) String userId,
            @RequestHeader(value = "X-Internal-Secret", required = false) String suppliedSecret) {
        if ((userId == null || userId.isBlank())
                && (suppliedSecret == null || !internalSecret.equals(suppliedSecret))) {
            throw new org.springframework.web.server.ResponseStatusException(
                    HttpStatus.UNAUTHORIZED, "Authentication required");
        }
        PaymentResponse response = paymentService.processPayment(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping({"/payments/{id}", "/api/payments/{id}"})
    @Operation(summary = "Get payment transaction by ID")
    public ResponseEntity<PaymentResponse> getPaymentById(@PathVariable String id) {
        return ResponseEntity.ok(paymentService.getPaymentById(id));
    }

    @GetMapping({"/payments/reference/{reference}", "/api/payments/reference/{reference}"})
    @Operation(summary = "Get payment status by transaction reference")
    public ResponseEntity<PaymentResponse> getPaymentByReference(@PathVariable String reference) {
        return ResponseEntity.ok(paymentService.getPaymentByReference(reference));
    }

    @PostMapping({"/payments/{id}/refund", "/api/payments/{id}/refund"})
    @Operation(summary = "Initiate simulated refund on a transaction")
    public ResponseEntity<RefundResponse> refundPayment(@PathVariable String id) {
        return ResponseEntity.ok(paymentService.refundPayment(id));
    }
}
