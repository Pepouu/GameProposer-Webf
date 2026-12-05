package com.gameproposer_Webf.controller;

import com.gameproposer_Webf.service.dto.LoginResponse;
import com.gameproposer_Webf.service.dto.UpdatePreferredGenresRequest;
import com.gameproposer_Webf.service.impl.UserProfileService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserProfileService userProfileService;

    public UserController(UserProfileService userProfileService) {
        this.userProfileService = userProfileService;
    }

    @GetMapping("/me")
    public ResponseEntity<LoginResponse.UserProfileResponse> me(@AuthenticationPrincipal Jwt jwt) {
        return ResponseEntity.ok(userProfileService.getProfile(jwt.getSubject()));
    }

    @PutMapping("/me/genres")
    public ResponseEntity<LoginResponse.UserProfileResponse> updateGenres(
            @AuthenticationPrincipal Jwt jwt,
            @Valid @RequestBody UpdatePreferredGenresRequest request
    ) {
        return ResponseEntity.ok(
                userProfileService.updatePreferredGenres(jwt.getSubject(), request.preferredGenres())
        );
    }
}