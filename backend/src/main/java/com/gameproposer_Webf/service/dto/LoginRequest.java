package com.gameproposer_Webf.service.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record LoginRequest(
        @NotBlank(message = "Az e-mail cím megadása kötelező.")
        @Email(message = "Érvényes e-mail címet adj meg.")
        String email,

        @NotBlank(message = "A jelszó megadása kötelező.")
        String password
) {}