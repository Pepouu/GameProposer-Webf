"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
    ALL_GENRES,
    ALL_PLATFORMS,
    type GameItem,
    type Genre,
    type Platform,
} from "@/types/game";
import type { UserProfile } from "@/types/auth";

export default function GamesCatalogPage() {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [recommendations, setRecommendations] = useState<GameItem[]>([]);
    const [games, setGames] = useState<GameItem[]>([]);

    const [query, setQuery] = useState("");
    const [genre, setGenre] = useState<Genre | "">("");
    const [platform, setPlatform] = useState<Platform | "">("");
    const [minRating, setMinRating] = useState("");

    const [loadingGames, setLoadingGames] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchGames = useCallback(
        async (filters?: {
            q?: string;
            genre?: Genre | "";
            platform?: Platform | "";
            minRating?: string;
        }) => {
            setLoadingGames(true);
            setError(null);

            const qVal = filters?.q ?? query;
            const genreVal = filters?.genre ?? genre;
            const platformVal = filters?.platform ?? platform;
            const ratingVal = filters?.minRating ?? minRating;

            const params = new URLSearchParams();
            if (qVal.trim()) params.set("q", qVal.trim());
            if (genreVal) params.set("genre", genreVal);
            if (platformVal) params.set("platform", platformVal);
            if (ratingVal.trim()) params.set("minRating", ratingVal.trim());

            try {
                const res = await fetch(
                    `/api/games${params.toString() ? `?${params.toString()}` : ""}`,
                    { cache: "no-store" }
                );
                const data = await res.json();
                if (!res.ok) {
                    setError(data?.detail ?? "Nem sikerült betölteni a játékokat.");
                    setGames([]);
                    return;
                }
                setGames(Array.isArray(data) ? data : []);
            } catch {
                setError("Hálózati hiba történt a katalógus betöltésekor.");
            } finally {
                setLoadingGames(false);
            }
        },
        [query, genre, platform, minRating]
    );

    useEffect(() => {
        let active = true;

        async function loadInitial() {
            await fetchGames({ q: "", genre: "", platform: "", minRating: "" });

            try {
                const meRes = await fetch("/api/auth/me", { cache: "no-store" });
                const meData = meRes.ok ? await meRes.json() : { user: null };
                if (!active) return;

                const currentUser: UserProfile | null = meData.user ?? null;
                setUser(currentUser);

                if (currentUser) {
                    const recRes = await fetch("/api/games/recommendations?limit=4", {
                        cache: "no-store",
                    });
                    if (recRes.ok && active) {
                        const recData = await recRes.json();
                        setRecommendations(Array.isArray(recData) ? recData : []);
                    }
                }
            } catch {
                if (active) {
                    setUser(null);
                    setRecommendations([]);
                }
            }
        }

        loadInitial();
        return () => {
            active = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    function handleFilterSubmit(e: FormEvent) {
        e.preventDefault();
        fetchGames();
    }

    function handleReset() {
        setQuery("");
        setGenre("");
        setPlatform("");
        setMinRating("");
        fetchGames({ q: "", genre: "", platform: "", minRating: "" });
    }

    return (
        <main className="mx-auto max-w-6xl px-4 py-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">Játék-katalógus</h1>
                    <p className="mt-1 text-sm text-slate-400">
                        Keress cím vagy leírás alapján, és szűrj műfaj, platform vagy értékelés szerint.
                    </p>
                </div>
                {user ? (
                    <Link
                        href="/profile"
                        className="rounded border border-indigo-500/40 bg-indigo-950/50 px-3 py-1.5 text-sm font-medium text-indigo-300 hover:bg-indigo-900/50"
                    >
                        Kedvenc műfajok szerkesztése ({user.preferredGenres.length})
                    </Link>
                ) : (
                    <Link
                        href="/login"
                        className="rounded border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm text-slate-300 hover:border-indigo-500 hover:text-white"
                    >
                        Lépj be a személyre szabott ajánlóhoz
                    </Link>
                )}
            </div>

            {user && recommendations.length > 0 && (
                <section
                    aria-labelledby="rec-heading"
                    className="mt-8 rounded-xl border border-indigo-500/30 bg-slate-900/70 p-5"
                >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <h2 id="rec-heading" className="text-lg font-semibold text-white">
                                Neked ajánlott játékok
                            </h2>
                            <p className="text-xs text-slate-400">
                                {user.preferredGenres.length > 0
                                    ? `Kedvenc műfajaid alapján: ${user.preferredGenres.join(", ")}`
                                    : "Még nincs mentett kedvenc műfajod — a legjobbra értékelt játékokat mutatjuk."}
                            </p>
                        </div>
                        <Link
                            href="/profile"
                            className="text-xs font-medium text-indigo-400 hover:underline"
                        >
                            Műfajok módosítása →
                        </Link>
                    </div>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {recommendations.map((game) => (
                            <article
                                key={`rec-${game.id}`}
                                className="flex flex-col justify-between rounded-lg border border-slate-800 bg-slate-950/80 p-4"
                            >
                                <div>
                                    <div className="flex items-start justify-between gap-2">
                                        <h3 className="font-semibold text-white">{game.title}</h3>
                                        <span className="shrink-0 rounded bg-amber-500/15 px-2 py-0.5 text-xs font-bold text-amber-300">
                      ★ {Number(game.rating).toFixed(1)}
                    </span>
                                    </div>
                                    <p className="mt-1 text-xs text-slate-400">{game.releaseYear}</p>
                                    <p className="mt-2 line-clamp-2 text-xs text-slate-300">
                                        {game.description}
                                    </p>
                                </div>

                                <div className="mt-3 flex flex-wrap gap-1">
                                    {game.matchedGenres.length > 0 ? (
                                        game.matchedGenres.map((g) => (
                                            <span
                                                key={g}
                                                className="rounded bg-indigo-600/30 px-2 py-0.5 text-[11px] font-medium text-indigo-200"
                                            >
                        Egyezés: {g}
                      </span>
                                        ))
                                    ) : (
                                        game.genres.slice(0, 2).map((g) => (
                                            <span
                                                key={g}
                                                className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300"
                                            >
                        {g}
                      </span>
                                        ))
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            )}

            <form
                onSubmit={handleFilterSubmit}
                className="mt-8 grid gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4 sm:grid-cols-2 lg:grid-cols-5"
            >
                <div className="lg:col-span-2">
                    <label htmlFor="filter-q" className="block text-xs font-medium text-slate-300">
                        Keresés (cím vagy leírás)
                    </label>
                    <input
                        id="filter-q"
                        type="text"
                        placeholder="pl. Witcher, roguelike, fantasy..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="mt-1 w-full rounded border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                    />
                </div>

                <div>
                    <label htmlFor="filter-genre" className="block text-xs font-medium text-slate-300">
                        Műfaj
                    </label>
                    <select
                        id="filter-genre"
                        value={genre}
                        onChange={(e) => setGenre(e.target.value as Genre | "")}
                        className="mt-1 w-full rounded border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                    >
                        <option value="">Összes műfaj</option>
                        {ALL_GENRES.map((g) => (
                            <option key={g} value={g}>
                                {g}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="filter-platform" className="block text-xs font-medium text-slate-300">
                        Platform
                    </label>
                    <select
                        id="filter-platform"
                        value={platform}
                        onChange={(e) => setPlatform(e.target.value as Platform | "")}
                        className="mt-1 w-full rounded border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                    >
                        <option value="">Összes platform</option>
                        {ALL_PLATFORMS.map((p) => (
                            <option key={p} value={p}>
                                {p}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="filter-rating" className="block text-xs font-medium text-slate-300">
                        Min. értékelés (0–10)
                    </label>
                    <input
                        id="filter-rating"
                        type="number"
                        step="0.1"
                        min="0"
                        max="10"
                        placeholder="pl. 9.0"
                        value={minRating}
                        onChange={(e) => setMinRating(e.target.value)}
                        className="mt-1 w-full rounded border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                    />
                </div>

                <div className="flex items-center gap-2 sm:col-span-2 lg:col-span-5">
                    <button
                        type="submit"
                        className="rounded bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
                    >
                        Szűrés alkalmazása
                    </button>
                    <button
                        type="button"
                        onClick={handleReset}
                        className="rounded border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-200 hover:bg-slate-700"
                    >
                        Szűrők törlése
                    </button>
                    <span className="ml-auto text-xs text-slate-400">
            Találatok: {games.length} játék
          </span>
                </div>
            </form>

            {error && (
                <div
                    role="alert"
                    className="mt-6 rounded border border-red-500/50 bg-red-950/60 p-3 text-sm text-red-200"
                >
                    {error}
                </div>
            )}

            {loadingGames ? (
                <p className="mt-8 text-sm text-slate-400">Játékok betöltése...</p>
            ) : games.length === 0 ? (
                <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/40 p-8 text-center">
                    <p className="text-slate-300">Nincs a megadott szűrőknek megfelelő játék.</p>
                    <button
                        type="button"
                        onClick={handleReset}
                        className="mt-3 rounded bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-indigo-500"
                    >
                        Összes játék mutatása
                    </button>
                </div>
            ) : (
                <section aria-label="Játéklista" className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {games.map((game) => (
                        <article
                            key={game.id}
                            className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/80 p-5 transition hover:border-slate-700"
                        >
                            <div>
                                <div className="flex items-start justify-between gap-3">
                                    <h2 className="text-lg font-semibold text-white">{game.title}</h2>
                                    <span className="shrink-0 rounded bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-300">
                    ★ {Number(game.rating).toFixed(1)}
                  </span>
                                </div>

                                <p className="mt-1 text-xs text-slate-400">
                                    Megjelenés: {game.releaseYear}
                                    {game.ratingSource ? ` • Forrás: ${game.ratingSource}` : ""}
                                </p>

                                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                                    {game.description}
                                </p>
                            </div>

                            <div className="mt-4 space-y-2 border-t border-slate-800/80 pt-3">
                                <div className="flex flex-wrap gap-1.5">
                                    {game.genres.map((g) => (
                                        <span
                                            key={g}
                                            className="rounded bg-indigo-500/15 px-2 py-0.5 text-xs font-medium text-indigo-300"
                                        >
                      {g}
                    </span>
                                    ))}
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {game.platforms.map((p) => (
                                        <span
                                            key={p}
                                            className="rounded border border-slate-700 bg-slate-800/80 px-2 py-0.5 text-[11px] text-slate-300"
                                        >
                      {p}
                    </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </section>
            )}
        </main>
    );
}