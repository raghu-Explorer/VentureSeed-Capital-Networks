package com.ventureseed.payment.dto;

import com.ventureseed.payment.entity.PaymentStatus;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PaymentResponse {
    private boolean success;
    private String transactionId;
    private PaymentStatus status;
    private BigDecimal amount;
    private String currency;
    private String method;
    private LocalDateTime timestamp;
    private String receiptUrl;
    private String disclaimer;
}
