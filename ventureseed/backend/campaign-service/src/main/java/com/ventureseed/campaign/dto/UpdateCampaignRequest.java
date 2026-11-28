package com.ventureseed.campaign.dto;

import com.ventureseed.campaign.entity.CampaignStatus;
import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateCampaignRequest {
    private String title;
    private String description;
    private String category;
    private BigDecimal fundingGoal;
    private String imageUrl;
    private String tags;
}
