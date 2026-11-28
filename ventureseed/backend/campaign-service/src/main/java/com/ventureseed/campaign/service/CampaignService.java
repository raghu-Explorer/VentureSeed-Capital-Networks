package com.ventureseed.campaign.service;

import com.ventureseed.campaign.dto.*;
import com.ventureseed.campaign.entity.CampaignStatus;

import java.math.BigDecimal;
import java.util.List;

public interface CampaignService {
    List<CampaignDto> getCampaigns(String search, String category, String status, String sortBy);
    CampaignDto getCampaignById(String id);
    List<CampaignDto> getFeaturedCampaigns();
    List<CampaignDto> getCreatorCampaigns(String creatorId);
    CampaignDto createCampaign(CreateCampaignRequest request, String creatorId, String creatorName, String creatorAvatar, String creatorBio);
    CampaignDto updateCampaign(String id, UpdateCampaignRequest request, String requesterId);
    CampaignDto updateCampaignStatus(String id, CampaignStatus status, String requesterId);
    void deleteCampaign(String id, String requesterId);
    CampaignDto incrementFunding(String id, BigDecimal amount, int backerDelta);
    CampaignMetricsDto getMetrics(String id);
}
