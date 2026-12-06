package com.gameproposer_Webf.controller;

import com.gameproposer_Webf.service.dto.*;
import com.gameproposer_Webf.service.impl.GameListService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lists")
public class GameListController {

    private final GameListService gameListService;

    public GameListController(GameListService gameListService) {
        this.gameListService = gameListService;
    }

    @GetMapping("/public")
    public List<GameListResponse> publicLists() {
        return gameListService.publicLists();
    }

    @GetMapping("/my")
    public List<GameListResponse> myLists(@AuthenticationPrincipal Jwt jwt) {
        return gameListService.myLists(jwt.getSubject());
    }

    @PostMapping
    public ResponseEntity<GameListResponse> createList(
            @AuthenticationPrincipal Jwt jwt,
            @Valid @RequestBody CreateGameListRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(gameListService.createList(jwt.getSubject(), request));
    }

    @PostMapping("/{listId}/items")
    public GameListResponse upsertItem(
            @AuthenticationPrincipal Jwt jwt,
            @PathVariable Long listId,
            @Valid @RequestBody UpsertGameListItemRequest request
    ) {
        return gameListService.upsertItem(jwt.getSubject(), listId, request);
    }

    @PatchMapping("/{listId}/items/{gameId}/status")
    public GameListResponse updateItemStatus(
            @AuthenticationPrincipal Jwt jwt,
            @PathVariable Long listId,
            @PathVariable Long gameId,
            @Valid @RequestBody UpdateGameListItemStatusRequest request
    ) {
        return gameListService.updateItemStatus(jwt.getSubject(), listId, gameId, request);
    }

    @DeleteMapping("/{listId}/items/{gameId}")
    public GameListResponse removeItem(
            @AuthenticationPrincipal Jwt jwt,
            @PathVariable Long listId,
            @PathVariable Long gameId
    ) {
        return gameListService.removeItem(jwt.getSubject(), listId, gameId);
    }

    @DeleteMapping("/{listId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteList(@AuthenticationPrincipal Jwt jwt, @PathVariable Long listId) {
        gameListService.deleteList(jwt.getSubject(), listId);
    }
}