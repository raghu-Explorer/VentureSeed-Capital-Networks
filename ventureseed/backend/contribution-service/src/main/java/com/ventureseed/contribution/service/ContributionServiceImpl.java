package com.ventureseed.contribution.service;

import com.ventureseed.contribution.client.CampaignClient;
import com.ventureseed.contribution.client.PaymentClient;
import com.ventureseed.contribution.dto.CreateContributionRequest;
import com.ventureseed.contribution.entity.Contribution;
import com.ventureseed.contribution.entity.ContributionStatus;
import com.ventureseed.contribution.repository.ContributionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ContributionServiceImpl implements ContributionService {

    private final ContributionRepository repository;
    private final CampaignClient campaignClient;
    private final PaymentClient paymentClient;

    @Value("${internal.secret:ventureseedInternalServiceSecret2026}")
    private String internalSecret;

    @Override
    @Transactional
    public Contribution createContribution(CreateContributionRequest request, String authenticatedUserId) {
        if (request.getAmount() == null || request.getAmount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Contribution amount must be positive");
        }

        Optional<Contribution> existing = repository.findByIdempotencyKey(request.getIdempotencyKey());
        if (existing.isPresent()) {
            return existing.get();
        }

        campaignClient.getCampaign(request.getCampaignId());

        Contribution contribution = new Contribution();
        contribution.setTransactionReference("tx-" + System.currentTimeMillis());
        contribution.setCampaignId(request.getCampaignId());
        contribution.setBackerId(authenticatedUserId);
        contribution.setAmount(request.getAmount());
        contribution.setCurrency(request.getCurrency());
        contribution.setStatus(ContributionStatus.PENDING);
        contribution.setPaymentMethod(request.getPaymentMethod());
        contribution.setRewardTier(request.getRewardTier());
        contribution.setIdempotencyKey(request.getIdempotencyKey());
        contribution.setCreatedAt(LocalDateTime.now());
        contribution = repository.save(contribution);

        PaymentClient.ProcessPaymentRequest paymentRequest = new PaymentClient.ProcessPaymentRequest(
                request.getAmount(), request.getPaymentMethod(), request.getCampaignId(),
                contribution.getId().toString(), authenticatedUserId, request.getIdempotencyKey(), false);
        Map<String, Object> payment = paymentClient.processPayment(paymentRequest, internalSecret);
        if (payment == null || !Boolean.TRUE.equals(payment.get("success"))) {
            contribution.setStatus(ContributionStatus.FAILED);
            contribution.setUpdatedAt(LocalDateTime.now());
            repository.save(contribution);
            throw new IllegalStateException("Payment processing failed");
        }

        contribution.setStatus(ContributionStatus.COMPLETED);
        contribution.setUpdatedAt(LocalDateTime.now());
        contribution = repository.save(contribution);

        campaignClient.incrementFunding(request.getCampaignId(),
                new CampaignClient.FundingUpdateRequest(request.getAmount(), 1), internalSecret);
        return contribution;
    }

    @Override
    public List<Contribution> getContributionsByBacker(String backerId) {
        return repository.findByBackerId(backerId);
    }

    @Override
    public List<Contribution> getContributionsByCampaign(String campaignId) {
        return repository.findByCampaignId(campaignId);
    }

    @Override
    public Optional<Contribution> getContribution(Long id) {
        return repository.findById(id);
    }
}
