package com.ventureseed.campaign.dto;

import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CampaignMetricsDto {
    private String campaignId;
    private BigDecimal fundingGoal;
    private BigDecimal raisedAmount;
    private int backerCount;
    private int percentFunded;
    private long daysRemaining;
    private boolean isExpired;
}
