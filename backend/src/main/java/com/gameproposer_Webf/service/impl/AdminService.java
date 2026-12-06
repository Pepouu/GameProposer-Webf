package com.gameproposer_Webf.service.impl;

import com.gameproposer_Webf.data.entity.*;
import com.gameproposer_Webf.data.repository.*;
import com.gameproposer_Webf.exception.ResourceNotFoundException;
import com.gameproposer_Webf.service.dto.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final GameRepository gameRepository;
    private final GameListRepository gameListRepository;
    private final GameListItemRepository gameListItemRepository;
    private final UserRepository userRepository;

    @Transactional
    public Game createGame(UpsertGameRequest req) {
        Set<Genre> genres = req.genres() == null ? Set.of() : req.genres();
        Set<Platform> platforms = req.platforms() == null ? Set.of() : req.platforms();
        String cleanExternalId = (req.externalId() == null || req.externalId().isBlank())
                ? null
                : req.externalId().trim();

        Game game = new Game(
                req.title().trim(),
                req.description().trim(),
                req.releaseYear(),
                req.rating(),
                req.ratingSource() == null ? null : req.ratingSource().trim(),
                cleanExternalId,
                genres,
                platforms
        );
        return gameRepository.save(game);
    }

    @Transactional
    public Game updateGame(Long gameId, UpsertGameRequest req) {
        Game game = gameRepository.findById(gameId)
                .orElseThrow(() -> new ResourceNotFoundException("A játék nem található (id=" + gameId + ")."));

        game.setTitle(req.title().trim());
        game.setDescription(req.description().trim());
        game.setReleaseYear(req.releaseYear());
        game.setRating(req.rating());
        game.setRatingSource(req.ratingSource() == null ? null : req.ratingSource().trim());
        game.setGenres(req.genres() == null ? Set.of() : req.genres());
        game.setPlatforms(req.platforms() == null ? Set.of() : req.platforms());

        return gameRepository.save(game);
    }

    @Transactional
    public void deleteGame(Long gameId) {
        Game game = gameRepository.findById(gameId)
                .orElseThrow(() -> new ResourceNotFoundException("A játék nem található (id=" + gameId + ")."));
        gameRepository.delete(game);
    }

    @Transactional
    public GameListResponse setListFeatured(Long listId, boolean featured) {
        GameList list = gameListRepository.findById(listId)
                .orElseThrow(() -> new ResourceNotFoundException("A lista nem található (id=" + listId + ")."));
        list.setFeatured(featured);
        GameList saved = gameListRepository.save(list);
        List<GameListItem> items = gameListItemRepository.findAllByGameListIdOrderByPositionAscAddedAtAsc(saved.getId());

        List<GameListResponse.ItemDto> itemDtos = items.stream()
                .map(i -> new GameListResponse.ItemDto(
                        i.getId(),
                        i.getGame().getId(),
                        i.getGame().getTitle(),
                        i.getGame().getReleaseYear(),
                        i.getGame().getRating(),
                        i.getStatus(),
                        i.getPosition(),
                        i.getAddedAt()
                ))
                .toList();

        return new GameListResponse(
                saved.getId(),
                saved.getName(),
                saved.getDescription(),
                saved.isPublic(),
                saved.isFeatured(),
                saved.getOwner().getName(),
                saved.getOwner().getEmail(),
                saved.getCreatedAt(),
                saved.getUpdatedAt(),
                itemDtos
        );
    }

    @Transactional(readOnly = true)
    public List<AdminUserResponse> listUsers() {
        return userRepository.findAll().stream()
                .map(u -> new AdminUserResponse(
                        u.getId(),
                        u.getName(),
                        u.getEmail(),
                        u.getRole(),
                        u.getCreatedAt()
                ))
                .toList();
    }

    @Transactional
    public AdminUserResponse updateUserRole(Long userId, Role newRole) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("A felhasználó nem található (id=" + userId + ")."));
        user.setRole(newRole);
        User saved = userRepository.save(user);
        return new AdminUserResponse(
                saved.getId(),
                saved.getName(),
                saved.getEmail(),
                saved.getRole(),
                saved.getCreatedAt()
        );
    }
}