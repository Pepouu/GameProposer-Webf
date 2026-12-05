package com.gameproposer_Webf.service.impl;

import com.gameproposer_Webf.data.entity.Role;
import com.gameproposer_Webf.data.entity.User;
import com.gameproposer_Webf.data.repository.UserRepository;
import com.gameproposer_Webf.security.JwtService;
import com.gameproposer_Webf.service.dto.LoginRequest;
import com.gameproposer_Webf.service.dto.LoginResponse;
import com.gameproposer_Webf.service.dto.RegisterRequest;
import com.gameproposer_Webf.service.dto.RegisterResponse;
import com.gameproposer_Webf.exception.DuplicateEmailException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.util.Locale;

@Service
public class AuthService {

    private static final int MAX_BCRYPT_BYTES = 72;

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional
    public RegisterResponse register(RegisterRequest request) {
        validatePassword(request.password(), request.confirmPassword());

        String normalizedEmail = normalizeEmail(request.email());
        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateEmailException("Ez az e-mail cím már regisztrálva van.");
        }

        // Szerepkör mindig USER, a kliens nem tud ADMIN jogosultságot kérni regisztrációkor
        User user = new User(
                request.name().trim(),
                normalizedEmail,
                passwordEncoder.encode(request.password()),
                Role.USER
        );
        User saved = userRepository.save(user);

        return new RegisterResponse(
                saved.getId(),
                saved.getName(),
                saved.getEmail(),
                saved.getRole(),
                saved.getCreatedAt()
        );
    }

    @Transactional(readOnly = true)
    public LoginResponse login(LoginRequest request) {
        validateBcryptByteLength(request.password());

        String normalizedEmail = normalizeEmail(request.email());
        User user = userRepository.findByEmailIgnoreCase(normalizedEmail)
                .orElseThrow(() -> new BadCredentialsException("Hibás e-mail cím vagy jelszó."));

        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new BadCredentialsException("Hibás e-mail cím vagy jelszó.");
        }

        JwtService.IssuedToken issued = jwtService.issueToken(user);
        LoginResponse.UserProfileResponse profile = new LoginResponse.UserProfileResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole(),
                user.getPreferredGenres()
        );

        return new LoginResponse(
                issued.token(),
                "Bearer",
                user.getRole(),
                issued.expiresAt(),
                profile
        );
    }

    @Transactional(readOnly = true)
    public LoginResponse.UserProfileResponse currentUser(String email) {
        User user = userRepository.findByEmailIgnoreCase(normalizeEmail(email))
                .orElseThrow(() -> new BadCredentialsException("Érvénytelen felhasználó."));
        return new LoginResponse.UserProfileResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole(),
                user.getPreferredGenres()
        );
    }

    private void validatePassword(String password, String confirmPassword) {
        if (!password.equals(confirmPassword)) {
            throw new IllegalArgumentException("A két jelszó nem egyezik.");
        }
        validateBcryptByteLength(password);
    }

    private void validateBcryptByteLength(String password) {
        int byteLength = password.getBytes(StandardCharsets.UTF_8).length;
        if (byteLength > MAX_BCRYPT_BYTES) {
            throw new IllegalArgumentException(
                    "A jelszó UTF-8 kódolásban legfeljebb 72 bájt hosszú lehet (bcrypt korlát)."
            );
        }
    }

    private String normalizeEmail(String email) {
        return email.trim().toLowerCase(Locale.ROOT);
    }
}