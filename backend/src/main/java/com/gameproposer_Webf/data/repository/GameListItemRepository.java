package com.gameproposer_Webf.data.repository;

import com.gameproposer_Webf.data.entity.GameListItem;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface GameListItemRepository extends JpaRepository<GameListItem, Long> {

    @EntityGraph(attributePaths = {"game"})
    List<GameListItem> findAllByGameListIdOrderByPositionAscAddedAtAsc(Long gameListId);

    @EntityGraph(attributePaths = {"game"})
    List<GameListItem> findAllByGameListIdInOrderByPositionAscAddedAtAsc(List<Long> gameListIds);

    Optional<GameListItem> findByGameListIdAndGameId(Long gameListId, Long gameId);
}