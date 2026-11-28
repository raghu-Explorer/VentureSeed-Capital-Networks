package com.ventureseed.campaign.dto;

import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CampaignUpdateDto {
    private String id;
    private String title;
    private String content;
    private LocalDate date;
}
