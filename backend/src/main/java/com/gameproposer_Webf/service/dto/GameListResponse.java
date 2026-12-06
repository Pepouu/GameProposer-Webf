package com.gameproposer_Webf.service.dto;

import com.gameproposer_Webf.data.entity.ListItemStatus;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record GameListResponse(
        Long id,
        String name,
        String description,
        boolean isPublic,
        boolean isFeatured,
        String ownerName,
        String ownerEmail,
        Instant createdAt,
        Instant updatedAt,
        List<ItemDto> items
) {
    public record ItemDto(
            Long id,
            Long gameId,
            String gameTitle,
            int releaseYear,
            BigDecimal rating,
            ListItemStatus status,
            int position,
            Instant addedAt
    ) {}
}