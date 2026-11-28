package com.ventureseed.contribution.controller;

import com.ventureseed.contribution.dto.CreateContributionRequest;
import com.ventureseed.contribution.entity.Contribution;
import com.ventureseed.contribution.service.ContributionService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/contributions")
public class ContributionController {

    private final ContributionService service;

    public ContributionController(ContributionService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Contribution> createContribution(@Valid @RequestBody CreateContributionRequest request,
                                                           @RequestHeader("X-User-ID") String userId) {
        Contribution contribution = service.createContribution(request, userId);
        return ResponseEntity.ok(contribution);
    }

    @GetMapping("/my")
    public ResponseEntity<List<Contribution>> getMyContributions(@RequestHeader("X-User-ID") String userId) {
        return ResponseEntity.ok(service.getContributionsByBacker(userId));
    }

    @GetMapping("/campaign/{campaignId}")
    public ResponseEntity<List<Contribution>> getByCampaign(@PathVariable String campaignId) {
        return ResponseEntity.ok(service.getContributionsByCampaign(campaignId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Contribution> getContribution(@PathVariable Long id) {
        return service.getContribution(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
