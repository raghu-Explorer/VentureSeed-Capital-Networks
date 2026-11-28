package com.ventureseed.contribution.service;

import com.ventureseed.contribution.dto.CreateContributionRequest;
import com.ventureseed.contribution.entity.Contribution;
import java.util.List;
import java.util.Optional;

public interface ContributionService {
    Contribution createContribution(CreateContributionRequest request, String authenticatedUserId);
    List<Contribution> getContributionsByBacker(String backerId);
    List<Contribution> getContributionsByCampaign(String campaignId);
    Optional<Contribution> getContribution(Long id);
}
