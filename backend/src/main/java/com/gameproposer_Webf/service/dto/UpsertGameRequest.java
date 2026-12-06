package com.gameproposer_Webf.service.dto;

import com.gameproposer_Webf.data.entity.Genre;
import com.gameproposer_Webf.data.entity.Platform;
import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.util.Set;

public record UpsertGameRequest(
        @NotBlank(message = "A játék címe kötelező.")
        @Size(max = 200, message = "A cím legfeljebb 200 karakter lehet.")
        String title,

        @NotBlank(message = "A leírás megadása kötelező.")
        String description,

        @Min(value = 1950, message = "A kiadási év legalább 1950 lehet.")
        @Max(value = 2100, message = "A kiadási év legfeljebb 2100 lehet.")
        int releaseYear,

        @NotNull(message = "Az értékelés kötelező.")
        @DecimalMin(value = "0.0", message = "Az értékelés legalább 0.0 lehet.")
        @DecimalMax(value = "10.0", message = "Az értékelés legfeljebb 10.0 lehet.")
        BigDecimal rating,

        @Size(max = 80, message = "Az értékelés forrása legfeljebb 80 karakter lehet.")
        String ratingSource,

        @Size(max = 120, message = "A külső azonosító legfeljebb 120 karakter lehet.")
        String externalId,

        Set<Genre> genres,
        Set<Platform> platforms
) {}