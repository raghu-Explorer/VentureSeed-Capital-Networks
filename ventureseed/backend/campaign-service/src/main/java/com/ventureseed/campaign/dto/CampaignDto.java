package com.ventureseed.campaign.dto;

import com.ventureseed.campaign.entity.CampaignStatus;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CampaignDto {
    private String id;
    private String title;
    private String description;
    private String category;
    private CampaignStatus status;
    private BigDecimal fundingGoal;
    private BigDecimal raisedAmount;
    private Integer backerCount;
    private String creatorId;
    private String creatorName;
    private String creatorAvatar;
    private String creatorBio;
    private String imageUrl;
    private LocalDate startDate;
    private LocalDate endDate;
    private BigDecimal minContribution;
    private List<String> tags;
    private Boolean featured;
    private List<CampaignUpdateDto> updates;
}
