package com.ventureseed.auth;

import com.ventureseed.auth.entity.Role;
import com.ventureseed.auth.entity.User;
import com.ventureseed.auth.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
@EnableDiscoveryClient
public class AuthServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(AuthServiceApplication.class, args);
    }

    @Bean
    public CommandLineRunner seedUsers(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (!userRepository.existsByEmail("creator@ventureseed.io")) {
                User creator = User.builder()
                        .id("user-creator-1")
                        .name("Arjun Verma")
                        .username("arjun_verma")
                        .email("creator@ventureseed.io")
                        .password(passwordEncoder.encode("creator123"))
                        .role(Role.CREATOR)
                        .avatar("https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80")
                        .title("Fintech Founder & Systems Architect")
                        .bio("Passionate about democratizing capital across Bharat.")
                        .location("Bengaluru, India")
                        .build();
                userRepository.save(creator);
            }

            if (!userRepository.existsByEmail("backer@ventureseed.io")) {
                User backer = User.builder()
                        .id("user-backer-1")
                        .name("Priya Sharma")
                        .username("priya_sharma")
                        .email("backer@ventureseed.io")
                        .password(passwordEncoder.encode("backer123"))
                        .role(Role.BACKER)
                        .avatar("https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80")
                        .title("Angel Investor & Tech Enthusiast")
                        .bio("Supporting breakthrough Indian startups shaping our future.")
                        .location("Mumbai, India")
                        .build();
                userRepository.save(backer);
            }
        };
    }
}
