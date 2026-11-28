package com.ventureseed.contribution.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

@Data
public class CreateContributionRequest {
    @NotNull
    private String campaignId;
    @Positive
    private java.math.BigDecimal amount;
    @NotNull
    private String currency;
    @NotNull
    private String paymentMethod;
    private String rewardTier;
    @NotNull
    private String idempotencyKey;
}
