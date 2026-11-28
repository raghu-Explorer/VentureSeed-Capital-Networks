package com.ventureseed.campaign.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "campaigns", indexes = {
    @Index(name = "idx_campaigns_status", columnList = "status"),
    @Index(name = "idx_campaigns_category", columnList = "category"),
    @Index(name = "idx_campaigns_creator_id", columnList = "creator_id"),
    @Index(name = "idx_campaigns_featured", columnList = "featured")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Campaign {

    @Id
    @Column(length = 36)
    private String id;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String description;

    @Column(nullable = false, length = 50)
    private String category;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private CampaignStatus status = CampaignStatus.ACTIVE;

    @Column(name = "funding_goal", nullable = false, precision = 18, scale = 2)
    private BigDecimal fundingGoal;

    @Column(name = "raised_amount", nullable = false, precision = 18, scale = 2)
    @Builder.Default
    private BigDecimal raisedAmount = BigDecimal.ZERO;

    @Column(name = "backer_count", nullable = false)
    @Builder.Default
    private Integer backerCount = 0;

    @Column(name = "creator_id", nullable = false, length = 36)
    private String creatorId;

    @Column(name = "creator_name", nullable = false, length = 100)
    private String creatorName;

    @Column(name = "creator_avatar", length = 500)
    private String creatorAvatar;

    @Column(name = "creator_bio", length = 255)
    private String creatorBio;

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(name = "start_date", nullable = false)
    private LocalDate startDate;

    @Column(name = "end_date", nullable = false)
    private LocalDate endDate;

    @Column(name = "min_contribution", nullable = false, precision = 18, scale = 2)
    @Builder.Default
    private BigDecimal minContribution = new BigDecimal("500.00");

    @Column(length = 255)
    private String tags;

    @Column(nullable = false)
    @Builder.Default
    private Boolean featured = false;

    @Version
    @Column(nullable = false)
    @Builder.Default
    private Long version = 0L;

    @OneToMany(mappedBy = "campaign", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<CampaignUpdate> updates = new ArrayList<>();

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    public void addUpdate(CampaignUpdate update) {
        updates.add(update);
        update.setCampaign(this);
    }
}
