package com.ventureseed.contribution.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;

import java.math.BigDecimal;
import java.util.Map;

@FeignClient(name = "CAMPAIGN-SERVICE", path = "/campaigns")
public interface CampaignClient {

    @GetMapping("/{id}")
    Map<String, Object> getCampaign(@PathVariable("id") String id);

    @PostMapping("/{id}/funding")
    Map<String, Object> incrementFunding(@PathVariable("id") String id,
                                         @RequestBody FundingUpdateRequest request,
                                         @RequestHeader("X-Internal-Secret") String internalSecret);

    record FundingUpdateRequest(BigDecimal amount, int backerDelta) {}
}
