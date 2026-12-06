package com.gameproposer_Webf.service.dto;

import com.gameproposer_Webf.data.entity.ListItemStatus;
import jakarta.validation.constraints.NotNull;

public record UpsertGameListItemRequest(
        @NotNull(message = "A játék azonosítója kötelező.")
        Long gameId,

        @NotNull(message = "A státusz megadása kötelező.")
        ListItemStatus status
) {}