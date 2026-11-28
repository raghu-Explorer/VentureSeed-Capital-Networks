package com.ventureseed.payment.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProcessPaymentRequest {

    @NotNull(message = "Amount is required")
    @DecimalMin(value = "1.00", message = "Amount must be at least ₹1.00")
    private BigDecimal amount;

    @NotBlank(message = "Payment method is required")
    private String method;

    private String campaignId;
    private String contributionId;
    private String backerId;
    private String idempotencyKey;
    private boolean forceFailure; // Optional test hook for testing failure branches
}
