package com.gameproposer_Webf.service.dto;

import com.gameproposer_Webf.data.entity.Genre;
import com.gameproposer_Webf.data.entity.Role;

import java.time.Instant;
import java.util.Set;

public record LoginResponse(
        String token,
        String tokenType,
        Role role,
        Instant expiresAt,
        UserProfileResponse user
) {
    public record UserProfileResponse(
            Long id,
            String name,
            String email,
            Role role,
            Set<Genre> preferredGenres
    ) {}
}