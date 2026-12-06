package com.gameproposer_Webf.data.repository;

import com.gameproposer_Webf.data.entity.GameList;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface GameListRepository extends JpaRepository<GameList, Long> {

    @EntityGraph(attributePaths = {"owner"})
    List<GameList> findAllByOwnerIdOrderByCreatedAtDesc(Long ownerId);

    @EntityGraph(attributePaths = {"owner"})
    List<GameList> findAllByIsPublicTrueOrderByCreatedAtDesc();

    @Override
    @EntityGraph(attributePaths = {"owner"})
    Optional<GameList> findById(Long id);
}