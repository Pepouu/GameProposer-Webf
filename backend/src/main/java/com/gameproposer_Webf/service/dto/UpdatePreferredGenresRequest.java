package com.gameproposer_Webf.service.dto;

import com.gameproposer_Webf.data.entity.Genre;
import jakarta.validation.constraints.NotNull;

import java.util.Set;

public record UpdatePreferredGenresRequest(
        @NotNull(message = "A műfajok listája nem lehet üres/null.")
        Set<Genre> preferredGenres
) {}