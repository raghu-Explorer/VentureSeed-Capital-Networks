package com.ventureseed.campaign.controller;

import com.ventureseed.campaign.dto.*;
import com.ventureseed.campaign.entity.CampaignStatus;
import com.ventureseed.campaign.service.CampaignService;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.nio.charset.StandardCharsets;
import java.util.List;

@Slf4j
@RestController
@RequiredArgsConstructor
@Tag(name = "Campaigns", description = "Campaign management and exploration APIs")
public class CampaignController {

    private final CampaignService campaignService;

    @Value("${jwt.secret:ventureseedSecretKeyForSigningJwtsMustBeAtLeast256BitsLongForHmacSha256SecurityVentureSeed2026}")
    private String jwtSecret;

    @Value("${internal.secret:ventureseedInternalServiceSecret2026}")
    private String internalSecret;

    @GetMapping({"/campaigns", "/api/campaigns"})
    @Operation(summary = "Explore campaigns with search, category, status, and sorting")
    public ResponseEntity<List<CampaignDto>> getCampaigns(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String sortBy) {
        List<CampaignDto> list = campaignService.getCampaigns(search, category, status, sortBy);
        return ResponseEntity.ok(list);
    }

    @GetMapping({"/campaigns/featured", "/api/campaigns/featured"})
    @Operation(summary = "Get featured campaigns for platform showcase")
    public ResponseEntity<List<CampaignDto>> getFeaturedCampaigns() {
        return ResponseEntity.ok(campaignService.getFeaturedCampaigns());
    }

    @GetMapping({"/campaigns/{id}", "/api/campaigns/{id}"})
    @Operation(summary = "Get single campaign details by ID")
    public ResponseEntity<CampaignDto> getCampaignById(@PathVariable String id) {
        return ResponseEntity.ok(campaignService.getCampaignById(id));
    }

    @GetMapping({"/campaigns/creator/{creatorId}", "/api/campaigns/creator/{creatorId}"})
    @Operation(summary = "Get campaigns by creator ID")
    public ResponseEntity<List<CampaignDto>> getCreatorCampaigns(@PathVariable String creatorId) {
        return ResponseEntity.ok(campaignService.getCreatorCampaigns(creatorId));
    }

    @GetMapping({"/campaigns/my", "/api/campaigns/my"})
    @Operation(summary = "Get campaigns created by the currently authenticated creator")
    public ResponseEntity<List<CampaignDto>> getMyCampaigns(
            @RequestHeader(value = "Authorization", required = false) String authHeader) {
        String userId = extractUserIdFromHeader(authHeader);
        return ResponseEntity.ok(campaignService.getCreatorCampaigns(userId));
    }

    @PostMapping({"/campaigns", "/api/campaigns"})
    @Operation(summary = "Create a new capital campaign")
    public ResponseEntity<CampaignDto> createCampaign(
            @Valid @RequestBody CreateCampaignRequest request,
            @RequestHeader(value = "Authorization", required = false) String authHeader) {
        Claims claims = extractClaimsFromHeader(authHeader);
        if (claims == null) {
            throw new org.springframework.web.server.ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authentication required");
        }
        String role = claims.get("role", String.class);
        if (!"CREATOR".equals(role)) {
            throw new org.springframework.web.server.ResponseStatusException(HttpStatus.FORBIDDEN, "Creator role required");
        }
        String creatorId = claims.getSubject();
        String creatorName = claims.get("name", String.class);

        CampaignDto created = campaignService.createCampaign(
                request,
                creatorId,
                creatorName,
                null,
                null
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping({"/campaigns/{id}", "/api/campaigns/{id}"})
    @Operation(summary = "Update an existing campaign")
    public ResponseEntity<CampaignDto> updateCampaign(
            @PathVariable String id,
            @RequestBody UpdateCampaignRequest request,
            @RequestHeader(value = "Authorization", required = false) String authHeader) {
        String userId = extractUserIdFromHeader(authHeader);
        return ResponseEntity.ok(campaignService.updateCampaign(id, request, userId));
    }

    @PatchMapping({"/campaigns/{id}/status", "/api/campaigns/{id}/status"})
    @Operation(summary = "Update campaign status (ACTIVE, PAUSED, CLOSED)")
    public ResponseEntity<CampaignDto> updateStatus(
            @PathVariable String id,
            @Valid @RequestBody UpdateStatusRequest request,
            @RequestHeader(value = "Authorization", required = false) String authHeader) {
        String userId = extractUserIdFromHeader(authHeader);
        return ResponseEntity.ok(campaignService.updateCampaignStatus(id, request.getStatus(), userId));
    }

    @DeleteMapping({"/campaigns/{id}", "/api/campaigns/{id}"})
    @Operation(summary = "Delete a campaign")
    public ResponseEntity<Void> deleteCampaign(
            @PathVariable String id,
            @RequestHeader(value = "Authorization", required = false) String authHeader) {
        String userId = extractUserIdFromHeader(authHeader);
        campaignService.deleteCampaign(id, userId);
        return ResponseEntity.noContent().build();
    }

    @PostMapping({"/campaigns/{id}/funding", "/api/campaigns/{id}/funding"})
    @Operation(summary = "Internal: Increment campaign raised amount upon confirmed contribution")
    public ResponseEntity<CampaignDto> incrementFunding(
            @PathVariable String id,
            @Valid @RequestBody FundingUpdateRequest request,
            @RequestHeader(value = "X-Internal-Secret", required = false) String suppliedSecret) {
        if (suppliedSecret == null || !internalSecret.equals(suppliedSecret)) {
            throw new org.springframework.web.server.ResponseStatusException(
                    HttpStatus.UNAUTHORIZED, "Internal service authentication required");
        }
        CampaignDto updated = campaignService.incrementFunding(id, request.getAmount(), request.getBackerDelta());
        return ResponseEntity.ok(updated);
    }

    @GetMapping({"/campaigns/{id}/metrics", "/api/campaigns/{id}/metrics"})
    @Operation(summary = "Get funding velocity and progress metrics")
    public ResponseEntity<CampaignMetricsDto> getMetrics(@PathVariable String id) {
        return ResponseEntity.ok(campaignService.getMetrics(id));
    }

    private String extractUserIdFromHeader(String authHeader) {
        Claims claims = extractClaimsFromHeader(authHeader);
        if (claims != null && claims.getSubject() != null) {
            return claims.getSubject();
        }
        throw new org.springframework.web.server.ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authentication required");
    }

    private Claims extractClaimsFromHeader(String authHeader) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            try {
                String token = authHeader.substring(7);
                byte[] keyBytes = jwtSecret.getBytes(StandardCharsets.UTF_8);
                if (keyBytes.length < 32) {
                    byte[] padded = new byte[32];
                    System.arraycopy(keyBytes, 0, padded, 0, keyBytes.length);
                    keyBytes = padded;
                }
                return Jwts.parser()
                        .verifyWith(Keys.hmacShaKeyFor(keyBytes))
                        .build()
                        .parseSignedClaims(token)
                        .getPayload();
            } catch (Exception e) {
                log.warn("Token parsing error: {}", e.getMessage());
            }
        }
        return null;
    }
}
