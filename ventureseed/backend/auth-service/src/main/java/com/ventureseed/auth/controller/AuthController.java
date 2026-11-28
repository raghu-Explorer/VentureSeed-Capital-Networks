package com.ventureseed.auth.controller;

import com.ventureseed.auth.dto.*;
import com.ventureseed.auth.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@Tag(name = "Authentication", description = "Authentication and User Profile APIs")
public class AuthController {

    private final AuthService authService;

    @PostMapping({"/auth/register", "/api/auth/register"})
    @Operation(summary = "Register a new user (CREATOR or BACKER)")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        AuthResponse response = authService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping({"/auth/login", "/api/auth/login"})
    @Operation(summary = "Authenticate user and issue JWT token")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

    @GetMapping({"/auth/me", "/api/auth/me"})
    @Operation(summary = "Get current authenticated user profile")
    public ResponseEntity<UserDto> getCurrentUser(Authentication authentication) {
        String userId = (String) authentication.getPrincipal();
        UserDto userDto = authService.getCurrentUser(userId);
        return ResponseEntity.ok(userDto);
    }

    @PutMapping({"/auth/profile", "/api/auth/profile"})
    @Operation(summary = "Update user profile details")
    public ResponseEntity<UserDto> updateProfile(Authentication authentication,
                                                 @RequestBody UpdateProfileRequest request) {
        String userId = (String) authentication.getPrincipal();
        UserDto updated = authService.updateProfile(userId, request);
        return ResponseEntity.ok(updated);
    }
}
