package com.gameproposer_Webf.controller;

import com.gameproposer_Webf.data.entity.Genre;
import com.gameproposer_Webf.data.entity.Platform;
import com.gameproposer_Webf.service.dto.GameResponse;
import com.gameproposer_Webf.service.impl.GameService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/games")
public class GameController {

    private final GameService gameService;

    public GameController(GameService gameService) {
        this.gameService = gameService;
    }

    @GetMapping
    public List<GameResponse> listGames(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) Genre genre,
            @RequestParam(required = false) Platform platform,
            @RequestParam(required = false) BigDecimal minRating
    ) {
        return gameService.listGames(q, genre, platform, minRating);
    }

    @GetMapping("/{id}")
    public GameResponse getGame(@PathVariable Long id) {
        return gameService.getGame(id);
    }

    @GetMapping("/recommendations")
    public List<GameResponse> recommendations(
            @AuthenticationPrincipal Jwt jwt,
            @RequestParam(defaultValue = "6") int limit
    ) {
        return gameService.recommendForUser(jwt.getSubject(), limit);
    }
}