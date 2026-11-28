package com.ventureseed.contribution;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableFeignClients(basePackages = "com.ventureseed.contribution.client")
public class ContributionServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(ContributionServiceApplication.class, args);
    }
}
