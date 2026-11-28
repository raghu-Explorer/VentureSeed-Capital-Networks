package com.ventureseed.campaign.service;

import com.ventureseed.campaign.dto.*;
import com.ventureseed.campaign.entity.Campaign;
import com.ventureseed.campaign.entity.CampaignStatus;
import com.ventureseed.campaign.repository.CampaignRepository;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class CampaignServiceImpl implements CampaignService {

    private final CampaignRepository campaignRepository;

    @Override
    @Transactional(readOnly = true)
    public List<CampaignDto> getCampaigns(String search, String category, String status, String sortBy) {
        Specification<Campaign> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (search != null && !search.trim().isEmpty()) {
                String pattern = "%" + search.trim().toLowerCase() + "%";
                Predicate titleMatch = cb.like(cb.lower(root.get("title")), pattern);
                Predicate descMatch = cb.like(cb.lower(root.get("description")), pattern);
                Predicate creatorMatch = cb.like(cb.lower(root.get("creatorName")), pattern);
                Predicate tagsMatch = cb.like(cb.lower(root.get("tags")), pattern);
                predicates.add(cb.or(titleMatch, descMatch, creatorMatch, tagsMatch));
            }

            if (category != null && !category.equalsIgnoreCase("All")) {
                predicates.add(cb.equal(root.get("category"), category));
            }

            if (status != null && !status.equalsIgnoreCase("All")) {
                try {
                    CampaignStatus s = CampaignStatus.valueOf(status.toUpperCase());
                    predicates.add(cb.equal(root.get("status"), s));
                } catch (IllegalArgumentException ignored) {
                }
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        List<Campaign> campaigns = campaignRepository.findAll(spec);

        // In-memory sorting for flexible options
        if (sortBy != null) {
            switch (sortBy) {
                case "most_funded":
                    campaigns.sort((a, b) -> b.getRaisedAmount().compareTo(a.getRaisedAmount()));
                    break;
                case "most_backed":
                    campaigns.sort((a, b) -> Integer.compare(b.getBackerCount(), a.getBackerCount()));
                    break;
                case "ending_soon":
                    campaigns.sort(Comparator.comparing(Campaign::getEndDate));
                    break;
                case "newest":
                    campaigns.sort(Comparator.comparing(Campaign::getStartDate).reversed());
                    break;
                case "goal_low_high":
                    campaigns.sort(Comparator.comparing(Campaign::getFundingGoal));
                    break;
                case "goal_high_low":
                    campaigns.sort((a, b) -> b.getFundingGoal().compareTo(a.getFundingGoal()));
                    break;
                default:
                    break;
            }
        }

        return campaigns.stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public CampaignDto getCampaignById(String id) {
        Campaign campaign = campaignRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Campaign not found with ID: " + id));
        return mapToDto(campaign);
    }

    @Override
    @Transactional(readOnly = true)
    public List<CampaignDto> getFeaturedCampaigns() {
        return campaignRepository.findByFeaturedTrue().stream()
                .map(this::mapToDto)
                .limit(6)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<CampaignDto> getCreatorCampaigns(String creatorId) {
        return campaignRepository.findByCreatorId(creatorId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public CampaignDto createCampaign(CreateCampaignRequest request,
                                      String creatorId,
                                      String creatorName,
                                      String creatorAvatar,
                                      String creatorBio) {
        if (request.getEndDate().isBefore(request.getStartDate())) {
            throw new IllegalArgumentException("Campaign end date must be after start date");
        }

        String defaultImage = request.getImageUrl() != null && !request.getImageUrl().isBlank()
                ? request.getImageUrl()
                : "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&auto=format&fit=crop&q=80";

        Campaign campaign = Campaign.builder()
                .id("camp-" + UUID.randomUUID().toString().substring(0, 8))
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory())
                .status(CampaignStatus.ACTIVE)
                .fundingGoal(request.getFundingGoal())
                .raisedAmount(BigDecimal.ZERO)
                .backerCount(0)
                .creatorId(creatorId)
                .creatorName(creatorName != null ? creatorName : "Arjun Verma")
                .creatorAvatar(creatorAvatar != null ? creatorAvatar : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80")
                .creatorBio(creatorBio != null ? creatorBio : "Verified Campaign Innovator")
                .imageUrl(defaultImage)
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .minContribution(request.getMinContribution() != null ? request.getMinContribution() : new BigDecimal("500.00"))
                .tags(request.getTags())
                .featured(false)
                .build();

        Campaign saved = campaignRepository.save(campaign);
        log.info("Created new campaign {} by creator {}", saved.getId(), creatorId);
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public CampaignDto updateCampaign(String id, UpdateCampaignRequest request, String requesterId) {
        Campaign campaign = campaignRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Campaign not found"));

        if (!campaign.getCreatorId().equals(requesterId)) {
            throw new SecurityException("You do not have permission to modify this campaign");
        }

        if (request.getTitle() != null && !request.getTitle().isBlank()) {
            campaign.setTitle(request.getTitle());
        }
        if (request.getDescription() != null && !request.getDescription().isBlank()) {
            campaign.setDescription(request.getDescription());
        }
        if (request.getCategory() != null && !request.getCategory().isBlank()) {
            campaign.setCategory(request.getCategory());
        }
        if (request.getFundingGoal() != null && request.getFundingGoal().compareTo(BigDecimal.ZERO) > 0) {
            campaign.setFundingGoal(request.getFundingGoal());
        }
        if (request.getImageUrl() != null && !request.getImageUrl().isBlank()) {
            campaign.setImageUrl(request.getImageUrl());
        }
        if (request.getTags() != null) {
            campaign.setTags(request.getTags());
        }

        Campaign updated = campaignRepository.save(campaign);
        return mapToDto(updated);
    }

    @Override
    @Transactional
    public CampaignDto updateCampaignStatus(String id, CampaignStatus status, String requesterId) {
        Campaign campaign = campaignRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Campaign not found"));

        if (!campaign.getCreatorId().equals(requesterId)) {
            throw new SecurityException("You do not have permission to change status for this campaign");
        }

        campaign.setStatus(status);
        Campaign updated = campaignRepository.save(campaign);
        log.info("Updated campaign {} status to {}", id, status);
        return mapToDto(updated);
    }

    @Override
    @Transactional
    public void deleteCampaign(String id, String requesterId) {
        Campaign campaign = campaignRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Campaign not found"));

        if (!campaign.getCreatorId().equals(requesterId)) {
            throw new SecurityException("You do not have permission to delete this campaign");
        }

        campaignRepository.delete(campaign);
        log.info("Deleted campaign {}", id);
    }

    @Override
    @Transactional
    public CampaignDto incrementFunding(String id, BigDecimal amount, int backerDelta) {
        campaignRepository.incrementFunding(id, amount, backerDelta);
        Campaign refreshed = campaignRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Campaign not found"));
        log.info("Incremented funding for campaign {} by {} INR (new total: {})", id, amount, refreshed.getRaisedAmount());
        return mapToDto(refreshed);
    }

    @Override
    @Transactional(readOnly = true)
    public CampaignMetricsDto getMetrics(String id) {
        Campaign campaign = campaignRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Campaign not found"));

        int percent = 0;
        if (campaign.getFundingGoal() != null && campaign.getFundingGoal().compareTo(BigDecimal.ZERO) > 0) {
            percent = campaign.getRaisedAmount()
                    .multiply(new BigDecimal("100"))
                    .divide(campaign.getFundingGoal(), 0, RoundingMode.HALF_UP)
                    .intValue();
        }

        long daysRemaining = ChronoUnit.DAYS.between(LocalDate.now(), campaign.getEndDate());
        boolean isExpired = daysRemaining <= 0;

        return CampaignMetricsDto.builder()
                .campaignId(campaign.getId())
                .fundingGoal(campaign.getFundingGoal())
                .raisedAmount(campaign.getRaisedAmount())
                .backerCount(campaign.getBackerCount())
                .percentFunded(percent)
                .daysRemaining(Math.max(0, daysRemaining))
                .isExpired(isExpired)
                .build();
    }

    private CampaignDto mapToDto(Campaign campaign) {
        List<String> tagsList = Collections.emptyList();
        if (campaign.getTags() != null && !campaign.getTags().isBlank()) {
            tagsList = Arrays.stream(campaign.getTags().split(","))
                    .map(String::trim)
                    .filter(t -> !t.isEmpty())
                    .collect(Collectors.toList());
        }

        List<CampaignUpdateDto> updateDtos = Collections.emptyList();
        if (campaign.getUpdates() != null) {
            updateDtos = campaign.getUpdates().stream()
                    .map(u -> CampaignUpdateDto.builder()
                            .id(u.getId())
                            .title(u.getTitle())
                            .content(u.getContent())
                            .date(u.getDate())
                            .build())
                    .collect(Collectors.toList());
        }

        return CampaignDto.builder()
                .id(campaign.getId())
                .title(campaign.getTitle())
                .description(campaign.getDescription())
                .category(campaign.getCategory())
                .status(campaign.getStatus())
                .fundingGoal(campaign.getFundingGoal())
                .raisedAmount(campaign.getRaisedAmount())
                .backerCount(campaign.getBackerCount())
                .creatorId(campaign.getCreatorId())
                .creatorName(campaign.getCreatorName())
                .creatorAvatar(campaign.getCreatorAvatar())
                .creatorBio(campaign.getCreatorBio())
                .imageUrl(campaign.getImageUrl())
                .startDate(campaign.getStartDate())
                .endDate(campaign.getEndDate())
                .minContribution(campaign.getMinContribution())
                .tags(tagsList)
                .featured(campaign.getFeatured())
                .updates(updateDtos)
                .build();
    }
}
