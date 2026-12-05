package com.gameproposer_Webf.service.dto;

import com.gameproposer_Webf.data.entity.Genre;
import com.gameproposer_Webf.data.entity.Platform;

import java.math.BigDecimal;
import java.util.List;
import java.util.Set;

public record GameResponse(
        Long id,
        String title,
        String description,
        int releaseYear,
        BigDecimal rating,
        String ratingSource,
        Set<Genre> genres,
        Set<Platform> platforms,
        List<Genre> matchedGenres
) {}