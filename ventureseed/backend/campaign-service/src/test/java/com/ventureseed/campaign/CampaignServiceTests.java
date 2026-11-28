package com.ventureseed.campaign;

import com.ventureseed.campaign.dto.CampaignDto;
import com.ventureseed.campaign.dto.CampaignMetricsDto;
import com.ventureseed.campaign.dto.CreateCampaignRequest;
import com.ventureseed.campaign.entity.CampaignStatus;
import com.ventureseed.campaign.service.CampaignService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@ActiveProfiles("test")
class CampaignServiceTests {

    @Autowired
    private CampaignService campaignService;

    @Test
    @DisplayName("Should successfully create a new campaign")
    void shouldCreateCampaign() {
        CreateCampaignRequest request = CreateCampaignRequest.builder()
                .title("AeroDrone — Automated Mountain Delivery")
                .description("Long-range electric drones for emergency medical deliveries across hilly terrain.")
                .category("AI & Robotics")
                .fundingGoal(new BigDecimal("1200000.00"))
                .minContribution(new BigDecimal("500.00"))
                .startDate(LocalDate.now())
                .endDate(LocalDate.now().plusDays(40))
                .tags("Robotics,Drones,Health")
                .build();

        CampaignDto created = campaignService.createCampaign(
                request,
                "user-creator-1",
                "Arjun Verma",
                null,
                null
        );

        assertNotNull(created);
        assertNotNull(created.getId());
        assertEquals("AeroDrone — Automated Mountain Delivery", created.getTitle());
        assertEquals(CampaignStatus.ACTIVE, created.getStatus());
        assertEquals(new BigDecimal("1200000.00"), created.getFundingGoal());
    }

    @Test
    @DisplayName("Should reject campaign where end date is before start date")
    void shouldRejectInvalidDates() {
        CreateCampaignRequest request = CreateCampaignRequest.builder()
                .title("Invalid Date Campaign")
                .description("This campaign has backwards dates.")
                .category("Fintech")
                .fundingGoal(new BigDecimal("500000.00"))
                .startDate(LocalDate.now().plusDays(10))
                .endDate(LocalDate.now()) // Invalid: before start date
                .build();

        assertThrows(IllegalArgumentException.class, () ->
                campaignService.createCampaign(request, "user-creator-1", "Arjun", null, null));
    }

    @Test
    @DisplayName("Should filter campaigns by category")
    void shouldFilterByCategory() {
        List<CampaignDto> fintechList = campaignService.getCampaigns(null, "Fintech", "All", null);
        assertNotNull(fintechList);
        for (CampaignDto c : fintechList) {
            assertEquals("Fintech", c.getCategory());
        }
    }

    @Test
    @DisplayName("Should atomically increment funding total and backer count")
    void shouldIncrementFunding() {
        List<CampaignDto> all = campaignService.getCampaigns(null, "All", "All", null);
        assertFalse(all.isEmpty());

        String campId = all.get(0).getId();
        BigDecimal initialRaised = all.get(0).getRaisedAmount();
        int initialBackers = all.get(0).getBackerCount();

        BigDecimal addition = new BigDecimal("5000.00");
        CampaignDto updated = campaignService.incrementFunding(campId, addition, 1);

        assertEquals(initialRaised.add(addition), updated.getRaisedAmount());
        assertEquals(initialBackers + 1, updated.getBackerCount());
    }

    @Test
    @DisplayName("Should calculate campaign metrics correctly")
    void shouldCalculateMetrics() {
        List<CampaignDto> all = campaignService.getCampaigns(null, "All", "All", null);
        assertFalse(all.isEmpty());

        String campId = all.get(0).getId();
        CampaignMetricsDto metrics = campaignService.getMetrics(campId);

        assertNotNull(metrics);
        assertEquals(campId, metrics.getCampaignId());
        assertTrue(metrics.getPercentFunded() >= 0);
    }
}
