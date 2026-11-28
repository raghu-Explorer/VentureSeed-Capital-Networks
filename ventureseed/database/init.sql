-- =============================================================================
-- VentureSeed Crowdfunding — Database Initialization & Schemas
-- Multi-Schema Architecture for Microservices
-- =============================================================================

-- 1. AUTH SERVICE SCHEMA
CREATE DATABASE IF NOT EXISTS `ventureseed_auth` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `ventureseed_auth`;

CREATE TABLE IF NOT EXISTS `users` (
    `id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(100) NOT NULL,
    `username` VARCHAR(50) NOT NULL,
    `email` VARCHAR(120) NOT NULL,
    `password` VARCHAR(255) NOT NULL,
    `role` VARCHAR(20) NOT NULL DEFAULT 'BACKER',
    `avatar` VARCHAR(500) NULL,
    `title` VARCHAR(150) NULL,
    `bio` TEXT NULL,
    `location` VARCHAR(100) NULL,
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uk_users_email` (`email`),
    UNIQUE KEY `uk_users_username` (`username`),
    KEY `idx_users_role` (`role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Demo users are seeded by AuthServiceApplication using BCrypt.


-- 2. CAMPAIGN SERVICE SCHEMA
CREATE DATABASE IF NOT EXISTS `ventureseed_campaign` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `ventureseed_campaign`;

CREATE TABLE IF NOT EXISTS `campaigns` (
    `id` VARCHAR(36) NOT NULL,
    `title` VARCHAR(255) NOT NULL,
    `description` TEXT NOT NULL,
    `category` VARCHAR(50) NOT NULL,
    `status` VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    `funding_goal` DECIMAL(18, 2) NOT NULL,
    `raised_amount` DECIMAL(18, 2) NOT NULL DEFAULT 0.00,
    `backer_count` INT NOT NULL DEFAULT 0,
    `creator_id` VARCHAR(36) NOT NULL,
    `creator_name` VARCHAR(100) NOT NULL,
    `creator_avatar` VARCHAR(500) NULL,
    `creator_bio` VARCHAR(255) NULL,
    `image_url` VARCHAR(500) NULL,
    `start_date` DATE NOT NULL,
    `end_date` DATE NOT NULL,
    `min_contribution` DECIMAL(18, 2) NOT NULL DEFAULT 500.00,
    `tags` VARCHAR(255) NULL,
    `featured` BOOLEAN NOT NULL DEFAULT FALSE,
    `version` BIGINT NOT NULL DEFAULT 0,
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_campaigns_status` (`status`),
    KEY `idx_campaigns_category` (`category`),
    KEY `idx_campaigns_creator_id` (`creator_id`),
    KEY `idx_campaigns_featured` (`featured`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `campaign_updates` (
    `id` VARCHAR(36) NOT NULL,
    `campaign_id` VARCHAR(36) NOT NULL,
    `title` VARCHAR(200) NOT NULL,
    `content` TEXT NOT NULL,
    `date` DATE NOT NULL,
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_updates_campaign_id` (`campaign_id`),
    CONSTRAINT `fk_updates_campaign` FOREIGN KEY (`campaign_id`) REFERENCES `campaigns` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed Sample Campaigns
INSERT INTO `campaigns` (`id`, `title`, `description`, `category`, `status`, `funding_goal`, `raised_amount`, `backer_count`, `creator_id`, `creator_name`, `creator_avatar`, `creator_bio`, `image_url`, `start_date`, `end_date`, `min_contribution`, `tags`, `featured`)
VALUES
('camp-101', 'AuraPay — Voice-Authorized UPI & Micro-SaaS Settlement', 'AuraPay is an AI-driven, biometric voice-verified payment gateway built specifically for Tier-2/Tier-3 retail merchants and gig contractors across India. It eliminates point-of-sale friction, reduces fraud with acoustic biometric matching, and enables instant batch settlements in under 5 seconds with zero hidden processing surcharges.', 'Fintech', 'ACTIVE', 2500000.00, 1875000.00, 142, 'user-creator-1', 'Arjun Verma', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', 'Serial fintech founder, ex-Paytm Product Lead, IIT Delhi Alum.', 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&auto=format&fit=crop&q=80', '2026-09-01', '2026-11-20', 500.00, 'Fintech,UPI,AI Security,Payments', TRUE),
('camp-102', 'AgriSense — Solar IoT Soil Nutri-Scan for Farmers', 'Portable, hyper-local soil chemistry testing devices powered by solar energy and edge compute. Farmers insert the sensor to receive real-time nitrogen, phosphorus, potassium, and moisture diagnostics on a simple multilingual WhatsApp interface within 60 seconds.', 'AgriTech', 'ACTIVE', 1500000.00, 1220000.00, 98, 'user-creator-2', 'Dr. Kavita Deshmukh', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80', 'Agronomy Researcher, IARI New Delhi.', 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=800&auto=format&fit=crop&q=80', '2026-09-10', '2026-11-30', 1000.00, 'AgriTech,IoT,Hardware,Sustainability', TRUE),
('camp-103', 'PulseGrid — Community Micro-Storage Batteries', 'Decentralized modular lithium-iron-phosphate battery packs that allow residential housing societies and apartment blocks to store solar surplus and trade clean power peer-to-peer at dynamic discount tariffs.', 'Clean Energy', 'ACTIVE', 4000000.00, 3100000.00, 215, 'user-creator-1', 'Arjun Verma', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', 'Clean-tech enthusiast & Hardware system architect.', 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=800&auto=format&fit=crop&q=80', '2026-08-15', '2026-12-15', 2500.00, 'Energy,Smart Grid,Battery Tech,Green Energy', TRUE)
ON DUPLICATE KEY UPDATE `id`=`id`;


-- 3. CONTRIBUTION SERVICE SCHEMA
CREATE DATABASE IF NOT EXISTS `ventureseed_contribution` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `ventureseed_contribution`;

CREATE TABLE IF NOT EXISTS `contributions` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `transaction_reference` VARCHAR(50) NOT NULL,
    `campaign_id` VARCHAR(36) NOT NULL,
    `backer_id` VARCHAR(36) NOT NULL,
    `amount` DECIMAL(18, 2) NOT NULL,
    `currency` VARCHAR(10) NOT NULL DEFAULT 'INR',
    `status` VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    `payment_method` VARCHAR(50) NULL,
    `reward_tier` VARCHAR(100) NULL,
    `idempotency_key` VARCHAR(100) NULL,
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uk_contributions_tx_ref` (`transaction_reference`),
    UNIQUE KEY `uk_contributions_idempotency` (`idempotency_key`),
    KEY `idx_contributions_backer_id` (`backer_id`),
    KEY `idx_contributions_campaign_id` (`campaign_id`),
    KEY `idx_contributions_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- 4. PAYMENT SERVICE SCHEMA
CREATE DATABASE IF NOT EXISTS `ventureseed_payment` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `ventureseed_payment`;

CREATE TABLE IF NOT EXISTS `payments` (
    `id` VARCHAR(36) NOT NULL,
    `transaction_id` VARCHAR(60) NOT NULL,
    `contribution_id` VARCHAR(36) NULL,
    `campaign_id` VARCHAR(36) NULL,
    `backer_id` VARCHAR(36) NULL,
    `amount` DECIMAL(18, 2) NOT NULL,
    `currency` VARCHAR(10) NOT NULL DEFAULT 'INR',
    `method` VARCHAR(50) NOT NULL,
    `status` VARCHAR(20) NOT NULL DEFAULT 'SUCCESS',
    `idempotency_key` VARCHAR(100) NULL,
    `receipt_url` VARCHAR(255) NULL,
    `disclaimer` VARCHAR(255) NOT NULL DEFAULT 'SIMULATED DEMO TRANSACTION — No real money was charged.',
    `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uk_payments_transaction_id` (`transaction_id`),
    UNIQUE KEY `uk_payments_idempotency` (`idempotency_key`),
    KEY `idx_payments_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
