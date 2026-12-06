package com.gameproposer_Webf.service.dto;

import com.gameproposer_Webf.data.entity.ListItemStatus;
import jakarta.validation.constraints.NotNull;

public record UpdateGameListItemStatusRequest(
        @NotNull(message = "Az új státusz megadása kötelező.")
        ListItemStatus status
) {}