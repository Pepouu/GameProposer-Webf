package com.gameproposer_Webf.service.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateGameListRequest(
        @NotBlank(message = "A lista neve nem lehet üres.")
        @Size(max = 120, message = "A lista neve maximum 120 karakter lehet.")
        String name,

        @Size(max = 500, message = "A leírás maximum 500 karakter lehet.")
        String description,

        boolean isPublic
) {}
