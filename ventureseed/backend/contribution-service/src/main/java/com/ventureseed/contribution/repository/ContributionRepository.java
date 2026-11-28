package com.ventureseed.contribution.repository;

import com.ventureseed.contribution.entity.Contribution;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ContributionRepository extends JpaRepository<Contribution, Long> {
    List<Contribution> findByBackerId(String backerId);
    List<Contribution> findByCampaignId(String campaignId);
    boolean existsByIdempotencyKey(String idempotencyKey);
    Optional<Contribution> findByIdempotencyKey(String idempotencyKey);
    boolean existsByTransactionReference(String transactionReference);
}
