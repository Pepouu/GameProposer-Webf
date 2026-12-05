package com.gameproposer_Webf.service.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
        @NotBlank(message = "A név megadása kötelező.")
        @Size(min = 2, max = 100, message = "A név 2 és 100 karakter közötti legyen.")
        String name,

        @NotBlank(message = "Az e-mail cím megadása kötelező.")
        @Email(message = "Érvényes e-mail címet adj meg.")
        @Size(max = 255, message = "Az e-mail cím legfeljebb 255 karakter lehet.")
        String email,

        @NotBlank(message = "A jelszó megadása kötelező.")
        @Size(min = 8, max = 72, message = "A jelszó 8 és 72 karakter közötti legyen.")
        String password,

        @NotBlank(message = "A jelszó megerősítése kötelező.")
        String confirmPassword
) {}