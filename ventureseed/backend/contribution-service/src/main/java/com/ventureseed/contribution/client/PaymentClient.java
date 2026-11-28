package com.ventureseed.contribution.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;

import java.math.BigDecimal;
import java.util.Map;

@FeignClient(name = "PAYMENT-SERVICE", path = "/payments")
public interface PaymentClient {

    @PostMapping
    Map<String, Object> processPayment(@RequestBody ProcessPaymentRequest request,
                                       @RequestHeader("X-Internal-Secret") String internalSecret);

    record ProcessPaymentRequest(BigDecimal amount, String method, String campaignId,
                                 String contributionId, String backerId, String idempotencyKey,
                                 boolean forceFailure) {}
}
