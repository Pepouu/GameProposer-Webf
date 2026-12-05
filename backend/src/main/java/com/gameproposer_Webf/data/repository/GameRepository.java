package com.gameproposer_Webf.data.repository;

import com.gameproposer_Webf.data.entity.Game;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface GameRepository extends JpaRepository<Game, Long> {

    @Override
    @EntityGraph(attributePaths = {"genres", "platforms"})
    List<Game> findAll();

    @Override
    @EntityGraph(attributePaths = {"genres", "platforms"})
    Optional<Game> findById(Long id);
}