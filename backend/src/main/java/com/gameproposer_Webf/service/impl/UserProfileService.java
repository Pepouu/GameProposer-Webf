package com.gameproposer_Webf.service.impl;

import com.gameproposer_Webf.data.entity.Genre;
import com.gameproposer_Webf.data.entity.User;
import com.gameproposer_Webf.data.repository.UserRepository;
import com.gameproposer_Webf.service.dto.LoginResponse;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.Locale;
import java.util.Set;

@Service
public class UserProfileService {

    private final UserRepository userRepository;

    public UserProfileService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public LoginResponse.UserProfileResponse getProfile(String email) {
        User user = findByNormalizedEmail(email);
        return toProfileResponse(user);
    }

    @Transactional
    public LoginResponse.UserProfileResponse updatePreferredGenres(String email, Set<Genre> genres) {
        User user = findByNormalizedEmail(email);
        Set<Genre> safeGenres = genres == null ? Set.of() : new HashSet<>(genres);
        user.setPreferredGenres(safeGenres);
        User saved = userRepository.save(user);
        return toProfileResponse(saved);
    }

    private User findByNormalizedEmail(String email) {
        return userRepository.findByEmailIgnoreCase(email.trim().toLowerCase(Locale.ROOT))
                .orElseThrow(() -> new BadCredentialsException("Érvénytelen felhasználó."));
    }

    private LoginResponse.UserProfileResponse toProfileResponse(User user) {
        return new LoginResponse.UserProfileResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole(),
                user.getPreferredGenres()
        );
    }
}