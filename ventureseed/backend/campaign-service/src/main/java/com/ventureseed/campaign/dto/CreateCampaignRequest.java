package com.ventureseed.campaign.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateCampaignRequest {

    @NotBlank(message = "Title is required")
    @Size(min = 5, max = 255, message = "Title must be between 5 and 255 characters")
    private String title;

    @NotBlank(message = "Description is required")
    @Size(min = 20, message = "Description must be at least 20 characters")
    private String description;

    @NotBlank(message = "Category is required")
    private String category;

    @NotNull(message = "Funding goal is required")
    @DecimalMin(value = "1000.00", message = "Minimum funding goal is ₹1,000")
    private BigDecimal fundingGoal;

    @DecimalMin(value = "100.00", message = "Minimum contribution is ₹100")
    private BigDecimal minContribution;

    @NotNull(message = "Start date is required")
    private LocalDate startDate;

    @NotNull(message = "End date is required")
    private LocalDate endDate;

    private String imageUrl;
    private String tags;
}
