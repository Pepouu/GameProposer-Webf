package com.gameproposer_Webf.service.impl;

import com.gameproposer_Webf.data.entity.*;
import com.gameproposer_Webf.data.repository.GameListItemRepository;
import com.gameproposer_Webf.data.repository.GameListRepository;
import com.gameproposer_Webf.data.repository.GameRepository;
import com.gameproposer_Webf.data.repository.UserRepository;
import com.gameproposer_Webf.exception.ResourceNotFoundException;
import com.gameproposer_Webf.service.dto.*;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class GameListService {

    private final GameListRepository gameListRepository;
    private final GameListItemRepository gameListItemRepository;
    private final GameRepository gameRepository;
    private final UserRepository userRepository;

    public GameListService(
            GameListRepository gameListRepository,
            GameListItemRepository gameListItemRepository,
            GameRepository gameRepository,
            UserRepository userRepository
    ) {
        this.gameListRepository = gameListRepository;
        this.gameListItemRepository = gameListItemRepository;
        this.gameRepository = gameRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<GameListResponse> myLists(String email) {
        User user = findUser(email);
        List<GameList> lists = gameListRepository.findAllByOwnerIdOrderByCreatedAtDesc(user.getId());
        return mapListsWithItems(lists);
    }

    @Transactional(readOnly = true)
    public List<GameListResponse> publicLists() {
        List<GameList> lists = gameListRepository.findAllByIsPublicTrueOrderByCreatedAtDesc();
        return mapListsWithItems(lists);
    }

    @Transactional
    public GameListResponse createList(String email, CreateGameListRequest request) {
        User owner = findUser(email);
        String cleanName = request.name().trim();
        String cleanDescription = request.description() == null ? null : request.description().trim();

        GameList saved = gameListRepository.save(
                new GameList(cleanName, cleanDescription, request.isPublic(), owner)
        );
        return toResponse(saved, List.of());
    }

    @Transactional
    public GameListResponse upsertItem(String email, Long listId, UpsertGameListItemRequest request) {
        User user = findUser(email);
        GameList list = findOwnedOrAdminList(listId, user);
        Game game = gameRepository.findById(request.gameId())
                .orElseThrow(() -> new ResourceNotFoundException("A játék nem található (id=" + request.gameId() + ")."));

        List<GameListItem> currentItems = gameListItemRepository
                .findAllByGameListIdOrderByPositionAscAddedAtAsc(list.getId());

        GameListItem item = gameListItemRepository
                .findByGameListIdAndGameId(list.getId(), game.getId())
                .orElseGet(() -> new GameListItem(list, game, request.status(), currentItems.size()));

        item.setStatus(request.status());
        gameListItemRepository.save(item);
        touchList(list);

        List<GameListItem> updatedItems = gameListItemRepository
                .findAllByGameListIdOrderByPositionAscAddedAtAsc(list.getId());
        return toResponse(list, updatedItems);
    }

    @Transactional
    public GameListResponse updateItemStatus(
            String email,
            Long listId,
            Long gameId,
            UpdateGameListItemStatusRequest request
    ) {
        User user = findUser(email);
        GameList list = findOwnedOrAdminList(listId, user);

        GameListItem item = gameListItemRepository
                .findByGameListIdAndGameId(list.getId(), gameId)
                .orElseThrow(() -> new ResourceNotFoundException("A játék nincs benne a listában."));

        item.setStatus(request.status());
        gameListItemRepository.save(item);
        touchList(list);

        List<GameListItem> updatedItems = gameListItemRepository
                .findAllByGameListIdOrderByPositionAscAddedAtAsc(list.getId());
        return toResponse(list, updatedItems);
    }

    @Transactional
    public GameListResponse removeItem(String email, Long listId, Long gameId) {
        User user = findUser(email);
        GameList list = findOwnedOrAdminList(listId, user);

        GameListItem item = gameListItemRepository
                .findByGameListIdAndGameId(list.getId(), gameId)
                .orElseThrow(() -> new ResourceNotFoundException("A játék nincs benne a listában."));

        gameListItemRepository.delete(item);
        touchList(list);

        List<GameListItem> updatedItems = gameListItemRepository
                .findAllByGameListIdOrderByPositionAscAddedAtAsc(list.getId());
        return toResponse(list, updatedItems);
    }

    @Transactional
    public void deleteList(String email, Long listId) {
        User user = findUser(email);
        GameList list = findOwnedOrAdminList(listId, user);
        gameListRepository.delete(list);
    }

    private void touchList(GameList list) {
        list.setName(list.getName());
        gameListRepository.save(list);
    }

    private List<GameListResponse> mapListsWithItems(List<GameList> lists) {
        if (lists.isEmpty()) {
            return List.of();
        }
        List<Long> ids = lists.stream().map(GameList::getId).toList();
        Map<Long, List<GameListItem>> itemsByListId = gameListItemRepository
                .findAllByGameListIdInOrderByPositionAscAddedAtAsc(ids)
                .stream()
                .collect(Collectors.groupingBy(i -> i.getGameList().getId()));

        return lists.stream()
                .map(list -> toResponse(list, itemsByListId.getOrDefault(list.getId(), List.of())))
                .toList();
    }

    private User findUser(String email) {
        return userRepository.findByEmailIgnoreCase(email.trim().toLowerCase(Locale.ROOT))
                .orElseThrow(() -> new BadCredentialsException("Érvénytelen felhasználó."));
    }

    private GameList findOwnedOrAdminList(Long listId, User user) {
        GameList list = gameListRepository.findById(listId)
                .orElseThrow(() -> new ResourceNotFoundException("A lista nem található (id=" + listId + ")."));
        boolean isOwner = list.getOwner().getId().equals(user.getId());
        boolean isAdmin = "ADMIN".equalsIgnoreCase(user.getRole().toString());
        if (!isOwner && !isAdmin) {
            throw new AccessDeniedException("Csak a lista tulajdonosa vagy admin módosíthatja ezt a listát.");
        }
        return list;
    }

    private GameListResponse toResponse(GameList list, List<GameListItem> items) {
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
                list.getId(),
                list.getName(),
                list.getDescription(),
                list.isPublic(),
                list.isFeatured(),
                list.getOwner().getName(),
                list.getOwner().getEmail(),
                list.getCreatedAt(),
                list.getUpdatedAt(),
                itemDtos
        );
    }
}