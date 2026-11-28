package com.ventureseed.auth.service;

import com.ventureseed.auth.dto.*;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
    UserDto getCurrentUser(String userId);
    UserDto updateProfile(String userId, UpdateProfileRequest request);
}
