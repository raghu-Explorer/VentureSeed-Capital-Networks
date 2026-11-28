package com.ventureseed.campaign.dto;

import com.ventureseed.campaign.entity.CampaignStatus;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateStatusRequest {
    @NotNull(message = "Status cannot be null")
    private CampaignStatus status;
}
