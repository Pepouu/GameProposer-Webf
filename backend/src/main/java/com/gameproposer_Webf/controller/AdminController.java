package com.gameproposer_Webf.controller;

import com.gameproposer_Webf.data.entity.Game;
import com.gameproposer_Webf.service.dto.*;
import com.gameproposer_Webf.service.impl.AdminService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    @PostMapping("/games")
    public ResponseEntity<Game> createGame(@Valid @RequestBody UpsertGameRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(adminService.createGame(request));
    }

    @PutMapping("/games/{gameId}")
    public Game updateGame(@PathVariable Long gameId, @Valid @RequestBody UpsertGameRequest request) {
        return adminService.updateGame(gameId, request);
    }

    @DeleteMapping("/games/{gameId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteGame(@PathVariable Long gameId) {
        adminService.deleteGame(gameId);
    }

    @PatchMapping("/lists/{listId}/featured")
    public GameListResponse toggleFeatured(
            @PathVariable Long listId,
            @RequestBody ToggleFeaturedRequest request
    ) {
        return adminService.setListFeatured(listId, request.featured());
    }

    @GetMapping("/users")
    public List<AdminUserResponse> listUsers() {
        return adminService.listUsers();
    }

    @PatchMapping("/users/{userId}/role")
    public AdminUserResponse updateUserRole(
            @PathVariable Long userId,
            @Valid @RequestBody UpdateUserRoleRequest request
    ) {
        return adminService.updateUserRole(userId, request.role());
    }
}