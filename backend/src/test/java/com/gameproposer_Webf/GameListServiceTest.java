package com.gameproposer_Webf;

import com.gameproposer_Webf.data.entity.GameList;
import com.gameproposer_Webf.data.entity.ListItemStatus;
import com.gameproposer_Webf.data.entity.Role;
import com.gameproposer_Webf.data.entity.User;
import com.gameproposer_Webf.data.repository.GameListItemRepository;
import com.gameproposer_Webf.data.repository.GameListRepository;
import com.gameproposer_Webf.data.repository.GameRepository;
import com.gameproposer_Webf.data.repository.UserRepository;
import com.gameproposer_Webf.exception.ResourceNotFoundException;
import com.gameproposer_Webf.service.dto.CreateGameListRequest;
import com.gameproposer_Webf.service.dto.GameListResponse;
import com.gameproposer_Webf.service.dto.UpdateGameListItemStatusRequest;
import com.gameproposer_Webf.service.impl.GameListService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class GameListServiceTest {

    @Mock
    private GameListRepository gameListRepository;

    @Mock
    private GameListItemRepository gameListItemRepository;

    @Mock
    private GameRepository gameRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private GameListService gameListService;

    private User owner;
    private User otherUser;
    private GameList sampleList;

    @BeforeEach
    void setUp() {
        owner = new User("Peter", "peter@example.com", "hashed", Role.USER);
        ReflectionTestUtils.setField(owner, "id", 1L);

        otherUser = new User("Alex", "alex@example.com", "hashed", Role.USER);
        ReflectionTestUtils.setField(otherUser, "id", 2L);

        sampleList = new GameList("Kedvencek", "Teszt lista", true, owner);
        ReflectionTestUtils.setField(sampleList, "id", 10L);
    }

    @Test
    void createList_shouldTrimFieldsAndSaveList() {
        when(userRepository.findByEmailIgnoreCase("peter@example.com")).thenReturn(Optional.of(owner));
        when(gameListRepository.save(any(GameList.class))).thenAnswer(inv -> {
            GameList arg = inv.getArgument(0);
            ReflectionTestUtils.setField(arg, "id", 10L);
            return arg;
        });

        GameListResponse response = gameListService.createList(
                "  PETER@example.com ",
                new CreateGameListRequest("  RPG Lista  ", "  Jó játékok  ", true)
        );

        assertEquals("RPG Lista", response.name());
        assertEquals("Jó játékok", response.description());
        assertTrue(response.isPublic());
        verify(gameListRepository).save(any(GameList.class));
    }

    @Test
    void updateItemStatus_shouldThrowAccessDeniedForNonOwnerNonAdmin() {
        when(userRepository.findByEmailIgnoreCase("alex@example.com")).thenReturn(Optional.of(otherUser));
        when(gameListRepository.findById(10L)).thenReturn(Optional.of(sampleList));

        assertThrows(
                AccessDeniedException.class,
                () -> gameListService.updateItemStatus(
                        "alex@example.com",
                        10L,
                        100L,
                        new UpdateGameListItemStatusRequest(ListItemStatus.COMPLETED)
                )
        );
        verify(gameListItemRepository, never()).save(any());
    }

    @Test
    void updateItemStatus_shouldThrowNotFoundWhenItemMissing() {
        when(userRepository.findByEmailIgnoreCase("peter@example.com")).thenReturn(Optional.of(owner));
        when(gameListRepository.findById(10L)).thenReturn(Optional.of(sampleList));
        when(gameListItemRepository.findByGameListIdAndGameId(10L, 100L)).thenReturn(Optional.empty());

        assertThrows(
                ResourceNotFoundException.class,
                () -> gameListService.updateItemStatus(
                        "peter@example.com",
                        10L,
                        100L,
                        new UpdateGameListItemStatusRequest(ListItemStatus.PLAYING)
                )
        );
    }

    @Test
    void deleteList_shouldAllowOwnerToDelete() {
        when(userRepository.findByEmailIgnoreCase("peter@example.com")).thenReturn(Optional.of(owner));
        when(gameListRepository.findById(10L)).thenReturn(Optional.of(sampleList));

        gameListService.deleteList("peter@example.com", 10L);

        verify(gameListRepository).delete(sampleList);
        assertEquals(List.of(), gameListService.myLists("peter@example.com"));
    }
}