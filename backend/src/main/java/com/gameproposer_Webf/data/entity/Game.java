package com.gameproposer_Webf.data.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "games")
public class Game {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "release_year", nullable = false)
    private int releaseYear;

    @Column(nullable = false, precision = 3, scale = 1)
    private BigDecimal rating;

    @Column(name = "rating_source", length = 80)
    private String ratingSource;

    @Column(name = "external_id", unique = true, length = 120)
    private String externalId;

    @ElementCollection(fetch = FetchType.LAZY)
    @CollectionTable(name = "game_genres", joinColumns = @JoinColumn(name = "game_id"))
    @Enumerated(EnumType.STRING)
    @Column(name = "genre", length = 30)
    private Set<Genre> genres = new HashSet<>();

    @ElementCollection(fetch = FetchType.LAZY)
    @CollectionTable(name = "game_platforms", joinColumns = @JoinColumn(name = "game_id"))
    @Enumerated(EnumType.STRING)
    @Column(name = "platform", length = 30)
    private Set<Platform> platforms = new HashSet<>();

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt = Instant.now();

    protected Game() {}

    public Game(String title, String description, int releaseYear, BigDecimal rating,
                String ratingSource, String externalId,
                Set<Genre> genres, Set<Platform> platforms) {
        this.title = title;
        this.description = description;
        this.releaseYear = releaseYear;
        this.rating = rating;
        this.ratingSource = ratingSource;
        this.externalId = externalId;
        this.genres = new HashSet<>(genres);
        this.platforms = new HashSet<>(platforms);
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public int getReleaseYear() { return releaseYear; }
    public void setReleaseYear(int releaseYear) { this.releaseYear = releaseYear; }
    public BigDecimal getRating() { return rating; }
    public void setRating(BigDecimal rating) { this.rating = rating; }
    public String getRatingSource() { return ratingSource; }
    public void setRatingSource(String ratingSource) { this.ratingSource = ratingSource; }
    public String getExternalId() { return externalId; }
    public Set<Genre> getGenres() { return genres; }
    public void setGenres(Set<Genre> genres) { this.genres = new HashSet<>(genres); }
    public Set<Platform> getPlatforms() { return platforms; }
    public void setPlatforms(Set<Platform> platforms) { this.platforms = new HashSet<>(platforms); }
    public Instant getCreatedAt() { return createdAt; }
}