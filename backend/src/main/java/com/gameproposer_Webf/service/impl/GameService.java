package com.gameproposer_Webf.service.impl;

import com.gameproposer_Webf.data.entity.Game;
import com.gameproposer_Webf.data.entity.Genre;
import com.gameproposer_Webf.data.entity.Platform;
import com.gameproposer_Webf.data.entity.User;
import com.gameproposer_Webf.data.repository.GameRepository;
import com.gameproposer_Webf.data.repository.UserRepository;
import com.gameproposer_Webf.exception.ResourceNotFoundException;
import com.gameproposer_Webf.service.dto.GameResponse;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Set;

@Service
public class GameService {

    private final GameRepository gameRepository;
    private final UserRepository userRepository;

    public GameService(GameRepository gameRepository, UserRepository userRepository) {
        this.gameRepository = gameRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<GameResponse> listGames(
            String query,
            Genre genre,
            Platform platform,
            BigDecimal minRating
    ) {
        String normalizedQuery = (query == null || query.isBlank())
                ? null
                : query.trim().toLowerCase(Locale.ROOT);

        return gameRepository.findAll().stream()
                .filter(g -> matchesQuery(g, normalizedQuery))
                .filter(g -> genre == null || g.getGenres().contains(genre))
                .filter(g -> platform == null || g.getPlatforms().contains(platform))
                .filter(g -> minRating == null || g.getRating().compareTo(minRating) >= 0)
                .sorted(Comparator.comparing(Game::getRating).reversed()
                        .thenComparing(Game::getTitle, String.CASE_INSENSITIVE_ORDER))
                .map(g -> toResponse(g, Set.of()))
                .toList();
    }

    @Transactional(readOnly = true)
    public GameResponse getGame(Long id) {
        Game game = gameRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("A játék nem található (id=" + id + ")."));
        return toResponse(game, Set.of());
    }

    @Transactional(readOnly = true)
    public List<GameResponse> recommendForUser(String email, int limit) {
        User user = userRepository.findByEmailIgnoreCase(email.trim().toLowerCase(Locale.ROOT))
                .orElseThrow(() -> new BadCredentialsException("Érvénytelen felhasználó."));

        Set<Genre> preferred = user.getPreferredGenres();
        int safeLimit = Math.max(1, Math.min(limit, 20));

        return gameRepository.findAll().stream()
                .map(game -> {
                    long matchCount = game.getGenres().stream()
                            .filter(preferred::contains)
                            .count();
                    return new ScoredGame(game, matchCount);
                })
                .sorted(Comparator.comparingLong(ScoredGame::matchCount).reversed()
                        .thenComparing((ScoredGame sg) -> sg.game().getRating(), Comparator.reverseOrder())
                        .thenComparing((ScoredGame sg) -> sg.game().getTitle(), String.CASE_INSENSITIVE_ORDER))
                .limit(safeLimit)
                .map(sg -> toResponse(sg.game(), preferred))
                .toList();
    }

    private boolean matchesQuery(Game game, String normalizedQuery) {
        if (normalizedQuery == null) {
            return true;
        }
        String title = game.getTitle() == null ? "" : game.getTitle().toLowerCase(Locale.ROOT);
        String desc = game.getDescription() == null ? "" : game.getDescription().toLowerCase(Locale.ROOT);
        return title.contains(normalizedQuery) || desc.contains(normalizedQuery);
    }

    private GameResponse toResponse(Game game, Set<Genre> preferredGenres) {
        List<Genre> matched = game.getGenres().stream()
                .filter(preferredGenres::contains)
                .sorted(Comparator.comparing(Enum::name))
                .toList();

        return new GameResponse(
                game.getId(),
                game.getTitle(),
                game.getDescription(),
                game.getReleaseYear(),
                game.getRating(),
                game.getRatingSource(),
                game.getGenres(),
                game.getPlatforms(),
                matched
        );
    }

    private record ScoredGame(Game game, long matchCount) {}
}