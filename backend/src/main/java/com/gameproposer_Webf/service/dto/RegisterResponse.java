package com.gameproposer_Webf.service.dto;

import com.gameproposer_Webf.data.entity.Role;

import java.time.Instant;

public record RegisterResponse(
        Long id,
        String name,
        String email,
        Role role,
        Instant createdAt
) {}