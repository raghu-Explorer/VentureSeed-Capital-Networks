package com.ventureseed.campaign;

import com.ventureseed.campaign.entity.Campaign;
import com.ventureseed.campaign.entity.CampaignStatus;
import com.ventureseed.campaign.entity.CampaignUpdate;
import com.ventureseed.campaign.repository.CampaignRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.context.annotation.Bean;

import java.math.BigDecimal;
import java.time.LocalDate;

@SpringBootApplication
@EnableDiscoveryClient
public class CampaignServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(CampaignServiceApplication.class, args);
    }

    @Bean
    public CommandLineRunner seedCampaigns(CampaignRepository campaignRepository) {
        return args -> {
            if (campaignRepository.count() == 0) {
                Campaign camp1 = Campaign.builder()
                        .id("camp-101")
                        .title("AuraPay — Voice-Authorized UPI & Micro-SaaS Settlement")
                        .description("AuraPay is an AI-driven, biometric voice-verified payment gateway built specifically for Tier-2/Tier-3 retail merchants and gig contractors across India. It eliminates point-of-sale friction, reduces fraud with acoustic biometric matching, and enables instant batch settlements in under 5 seconds with zero hidden processing surcharges.")
                        .category("Fintech")
                        .status(CampaignStatus.ACTIVE)
                        .fundingGoal(new BigDecimal("2500000.00"))
                        .raisedAmount(new BigDecimal("1875000.00"))
                        .backerCount(142)
                        .creatorId("user-creator-1")
                        .creatorName("Arjun Verma")
                        .creatorAvatar("https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80")
                        .creatorBio("Serial fintech founder, ex-Paytm Product Lead, IIT Delhi Alum.")
                        .imageUrl("https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&auto=format&fit=crop&q=80")
                        .startDate(LocalDate.of(2026, 9, 1))
                        .endDate(LocalDate.of(2026, 11, 20))
                        .minContribution(new BigDecimal("500.00"))
                        .tags("Fintech,UPI,AI Security,Payments")
                        .featured(true)
                        .build();

                camp1.addUpdate(CampaignUpdate.builder()
                        .id("up-1")
                        .title("Beta Trial with 50 Merchants live in Pune")
                        .content("Our pilot has crossed 12,000 voice authorizations with 99.98% accuracy.")
                        .date(LocalDate.of(2026, 10, 15))
                        .build());

                camp1.addUpdate(CampaignUpdate.builder()
                        .id("up-2")
                        .title("RBI Regulatory Sandbox Approval")
                        .content("Received clearance to test the acoustic acoustic-tokenization model in cohort 6.")
                        .date(LocalDate.of(2026, 10, 2))
                        .build());

                campaignRepository.save(camp1);

                Campaign camp2 = Campaign.builder()
                        .id("camp-102")
                        .title("AgriSense — Solar IoT Soil Nutri-Scan for Farmers")
                        .description("Portable, hyper-local soil chemistry testing devices powered by solar energy and edge compute. Farmers insert the sensor to receive real-time nitrogen, phosphorus, potassium, and moisture diagnostics on a simple multilingual WhatsApp interface within 60 seconds.")
                        .category("AgriTech")
                        .status(CampaignStatus.ACTIVE)
                        .fundingGoal(new BigDecimal("1500000.00"))
                        .raisedAmount(new BigDecimal("1220000.00"))
                        .backerCount(98)
                        .creatorId("user-creator-2")
                        .creatorName("Dr. Kavita Deshmukh")
                        .creatorAvatar("https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80")
                        .creatorBio("Agronomy Researcher, IARI New Delhi.")
                        .imageUrl("https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=800&auto=format&fit=crop&q=80")
                        .startDate(LocalDate.of(2026, 9, 10))
                        .endDate(LocalDate.of(2026, 11, 30))
                        .minContribution(new BigDecimal("1000.00"))
                        .tags("AgriTech,IoT,Hardware,Sustainability")
                        .featured(true)
                        .build();

                campaignRepository.save(camp2);

                Campaign camp3 = Campaign.builder()
                        .id("camp-103")
                        .title("PulseGrid — Community Micro-Storage Batteries")
                        .description("Decentralized modular lithium-iron-phosphate battery packs that allow residential housing societies and apartment blocks to store solar surplus and trade clean power peer-to-peer at dynamic discount tariffs.")
                        .category("Clean Energy")
                        .status(CampaignStatus.ACTIVE)
                        .fundingGoal(new BigDecimal("4000000.00"))
                        .raisedAmount(new BigDecimal("3100000.00"))
                        .backerCount(215)
                        .creatorId("user-creator-1")
                        .creatorName("Arjun Verma")
                        .creatorAvatar("https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80")
                        .creatorBio("Clean-tech enthusiast & Hardware system architect.")
                        .imageUrl("https://images.unsplash.com/photo-1509391365360-2e959784a276?w=800&auto=format&fit=crop&q=80")
                        .startDate(LocalDate.of(2026, 8, 15))
                        .endDate(LocalDate.of(2026, 12, 15))
                        .minContribution(new BigDecimal("2500.00"))
                        .tags("Energy,Smart Grid,Battery Tech,Green Energy")
                        .featured(true)
                        .build();

                campaignRepository.save(camp3);
            }
        };
    }
}
