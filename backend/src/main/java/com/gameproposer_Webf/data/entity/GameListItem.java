package com.gameproposer_Webf.data.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(
        name = "game_list_items",
        uniqueConstraints = @UniqueConstraint(name = "uq_list_game", columnNames = {"game_list_id", "game_id"})
)
public class GameListItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "game_list_id", nullable = false)
    private GameList gameList;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "game_id", nullable = false)
    private Game game;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private ListItemStatus status = ListItemStatus.WISHLIST;

    @Column(nullable = false)
    private int position;

    @Column(name = "added_at", nullable = false, updatable = false)
    private Instant addedAt = Instant.now();

    protected GameListItem() {}

    public GameListItem(GameList gameList, Game game, ListItemStatus status, int position) {
        this.gameList = gameList;
        this.game = game;
        this.status = status;
        this.position = position;
    }

    public Long getId() { return id; }
    public GameList getGameList() { return gameList; }
    public Game getGame() { return game; }
    public ListItemStatus getStatus() { return status; }
    public void setStatus(ListItemStatus status) { this.status = status; }
    public int getPosition() { return position; }
    public void setPosition(int position) { this.position = position; }
    public Instant getAddedAt() { return addedAt; }
}