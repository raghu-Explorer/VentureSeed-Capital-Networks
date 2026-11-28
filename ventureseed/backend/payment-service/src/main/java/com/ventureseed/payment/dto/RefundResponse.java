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
public class RefundResponse {
    private String transactionId;
    private PaymentStatus status;
    private BigDecimal refundedAmount;
    private LocalDateTime timestamp;
    private String message;
}
