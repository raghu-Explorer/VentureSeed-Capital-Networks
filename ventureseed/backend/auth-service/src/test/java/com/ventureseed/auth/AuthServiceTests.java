package com.ventureseed.auth;

import com.ventureseed.auth.dto.AuthResponse;
import com.ventureseed.auth.dto.LoginRequest;
import com.ventureseed.auth.dto.RegisterRequest;
import com.ventureseed.auth.entity.Role;
import com.ventureseed.auth.service.AuthService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.test.context.ActiveProfiles;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@ActiveProfiles("test")
class AuthServiceTests {

    @Autowired
    private AuthService authService;

    @Test
    @DisplayName("Should successfully register a new backer")
    void shouldRegisterNewUser() {
        RegisterRequest request = RegisterRequest.builder()
                .fullName("Test Investor")
                .username("test_investor_" + System.currentTimeMillis())
                .email("investor_" + System.currentTimeMillis() + "@test.com")
                .password("securePassword123")
                .role(Role.BACKER)
                .build();

        AuthResponse response = authService.register(request);

        assertNotNull(response);
        assertTrue(response.isSuccess());
        assertNotNull(response.getToken());
        assertEquals(request.getFullName(), response.getUser().getName());
        assertEquals(Role.BACKER, response.getUser().getRole());
    }

    @Test
    @DisplayName("Should reject registration with duplicate email")
    void shouldRejectDuplicateEmail() {
        String email = "duplicate_" + System.currentTimeMillis() + "@test.com";

        RegisterRequest first = RegisterRequest.builder()
                .fullName("First User")
                .username("user1_" + System.currentTimeMillis())
                .email(email)
                .password("password123")
                .role(Role.BACKER)
                .build();
        authService.register(first);

        RegisterRequest second = RegisterRequest.builder()
                .fullName("Second User")
                .username("user2_" + System.currentTimeMillis())
                .email(email)
                .password("password123")
                .role(Role.CREATOR)
                .build();

        assertThrows(IllegalArgumentException.class, () -> authService.register(second));
    }

    @Test
    @DisplayName("Should login with seeded demo creator")
    void shouldLoginWithSeededCreator() {
        LoginRequest request = LoginRequest.builder()
                .email("creator@ventureseed.io")
                .password("creator123")
                .build();

        AuthResponse response = authService.login(request);

        assertNotNull(response);
        assertTrue(response.isSuccess());
        assertNotNull(response.getToken());
        assertEquals("Arjun Verma", response.getUser().getName());
        assertEquals(Role.CREATOR, response.getUser().getRole());
    }

    @Test
    @DisplayName("Should reject login with invalid password")
    void shouldRejectInvalidPassword() {
        LoginRequest request = LoginRequest.builder()
                .email("creator@ventureseed.io")
                .password("wrongpassword")
                .build();

        assertThrows(BadCredentialsException.class, () -> authService.login(request));
    }
}
