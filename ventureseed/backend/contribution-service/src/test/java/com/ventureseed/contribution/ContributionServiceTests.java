package com.ventureseed.contribution;

import com.ventureseed.contribution.client.CampaignClient;
import com.ventureseed.contribution.client.PaymentClient;
import com.ventureseed.contribution.dto.CreateContributionRequest;
import com.ventureseed.contribution.entity.Contribution;
import com.ventureseed.contribution.entity.ContributionStatus;
import com.ventureseed.contribution.repository.ContributionRepository;
import com.ventureseed.contribution.service.ContributionServiceImpl;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class ContributionServiceTests {

    private final ContributionRepository repository = mock(ContributionRepository.class);
    private final CampaignClient campaignClient = mock(CampaignClient.class);
    private final PaymentClient paymentClient = mock(PaymentClient.class);
    private final ContributionServiceImpl service = new ContributionServiceImpl(repository, campaignClient, paymentClient);

    @Test
    void completedContributionUpdatesCampaignAndPayment() {
        CreateContributionRequest request = new CreateContributionRequest();
        request.setCampaignId("camp-101");
        request.setAmount(new BigDecimal("500.00"));
        request.setCurrency("INR");
        request.setPaymentMethod("UPI");
        request.setIdempotencyKey("idem-101");

        when(repository.findByIdempotencyKey("idem-101")).thenReturn(Optional.empty());
        when(campaignClient.getCampaign("camp-101")).thenReturn(Map.of("id", "camp-101"));
        when(repository.save(any(Contribution.class))).thenAnswer(invocation -> {
            Contribution contribution = invocation.getArgument(0);
            if (contribution.getId() == null) contribution.setId(42L);
            return contribution;
        });
        when(paymentClient.processPayment(any(), any())).thenReturn(Map.of("success", true));

        Contribution result = service.createContribution(request, "user-backer-1");

        assertEquals(ContributionStatus.COMPLETED, result.getStatus());
        verify(paymentClient).processPayment(any(PaymentClient.ProcessPaymentRequest.class), any());
        verify(campaignClient).incrementFunding(
                eq("camp-101"), any(CampaignClient.FundingUpdateRequest.class), any());
    }

    @Test
    void duplicateRequestReturnsExistingContribution() {
        CreateContributionRequest request = new CreateContributionRequest();
        request.setCampaignId("camp-101");
        request.setAmount(new BigDecimal("500.00"));
        request.setCurrency("INR");
        request.setPaymentMethod("UPI");
        request.setIdempotencyKey("idem-duplicate");

        Contribution existing = new Contribution();
        existing.setIdempotencyKey("idem-duplicate");
        existing.setStatus(ContributionStatus.COMPLETED);
        when(repository.findByIdempotencyKey("idem-duplicate")).thenReturn(Optional.of(existing));

        Contribution result = service.createContribution(request, "user-backer-1");

        assertSame(existing, result);
        verifyNoInteractions(campaignClient, paymentClient);
    }
}
