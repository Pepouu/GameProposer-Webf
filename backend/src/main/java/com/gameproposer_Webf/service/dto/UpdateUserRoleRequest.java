package com.gameproposer_Webf.service.dto;

import com.gameproposer_Webf.data.entity.Role;
import jakarta.validation.constraints.NotNull;

public record UpdateUserRoleRequest(
        @NotNull(message = "A szerepkör megadása kötelező.")
        Role role
) {}