package com.ventureseed.campaign.repository;

import com.ventureseed.campaign.entity.Campaign;
import com.ventureseed.campaign.entity.CampaignStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface CampaignRepository extends JpaRepository<Campaign, String>, JpaSpecificationExecutor<Campaign> {

    List<Campaign> findByFeaturedTrue();

    List<Campaign> findByCreatorId(String creatorId);

    List<Campaign> findByStatus(CampaignStatus status);

    @Modifying
    @Query("UPDATE Campaign c SET c.raisedAmount = c.raisedAmount + :amount, c.backerCount = c.backerCount + :backerDelta WHERE c.id = :id")
    int incrementFunding(@Param("id") String id,
                         @Param("amount") BigDecimal amount,
                         @Param("backerDelta") int backerDelta);
}
