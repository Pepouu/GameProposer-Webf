"use client";

import React, {useEffect, useState } from "react";
import type { GameListResponse } from "@/types/gameList";

interface AdminUser {
    id: number;
    name: string;
    email: string;
    role: "USER" | "ADMIN";
    createdAt?: string;
}

interface CatalogGame {
    id: number;
    title: string;
    description: string;
    releaseYear: number;
    rating: number;
    ratingSource?: string | null;
}

export default function AdminPage() {
    const [tab, setTab] = useState<"lists" | "games" | "users">("lists");
    const [lists, setLists] = useState<GameListResponse[]>([]);
    const [games, setGames] = useState<CatalogGame[]>([]);
    const [users, setUsers] = useState<AdminUser[]>([]);

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [forbidden, setForbidden] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [infoMsg, setInfoMsg] = useState<string | null>(null);

    // Új játék űrlap
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [releaseYear, setReleaseYear] = useState("2026");
    const [rating, setRating] = useState("8.5");
    const [ratingSource, setRatingSource] = useState("IGN");

    const parseError = async (res: Response): Promise<string> => {
        try {
            const d = await res.json();
            return d?.detail || d?.message || d?.title || `Hiba (${res.status})`;
        } catch {
            return `Hiba történt (${res.status})`;
        }
    };

    useEffect(() => {
        let active = true;

        const run = async () => {
            setErrorMsg(null);
            setForbidden(false);

            try {
                const [pubRes, gamesRes, usersRes] = await Promise.all([
                    fetch("/api/lists/public", { cache: "no-store" }),
                    fetch("/api/games", { cache: "no-store" }),
                    fetch("/api/admin/users", { cache: "no-store" }),
                ]);

                if (!active) return;

                if (pubRes.ok) {
                    const pubData = await pubRes.json();
                    if (active) setLists(Array.isArray(pubData) ? pubData : []);
                }

                if (gamesRes.ok) {
                    const gData = await gamesRes.json();
                    const arr = Array.isArray(gData) ? gData : Array.isArray(gData?.content) ? gData.content : [];
                    if (active) setGames(arr);
                }

                if (usersRes.status === 401 || usersRes.status === 403) {
                    if (active) {
                        setForbidden(true);
                        setErrorMsg("Ehhez az oldalhoz ADMIN jogosultság szükséges.");
                    }
                } else if (usersRes.ok) {
                    const uData = await usersRes.json();
                    if (active) setUsers(Array.isArray(uData) ? uData : []);
                }
            } catch {
                if (active) setErrorMsg("Nem sikerült betölteni az admin adatokat.");
            } finally {
                if (active) setLoading(false);
            }
        };

        void run();

        return () => {
            active = false;
        };
    }, []);

    const handleToggleFeatured = async (list: GameListResponse) => {
        setSubmitting(true);
        setErrorMsg(null);
        setInfoMsg(null);
        try {
            const res = await fetch(`/api/admin/lists/${list.id}/featured`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ featured: !list.isFeatured }),
            });
            if (!res.ok) {
                setErrorMsg(await parseError(res));
                return;
            }
            const updated: GameListResponse = await res.json();
            setLists((prev) => prev.map((item) => (item.id === list.id ? updated : item)));
            setInfoMsg(`„${updated.name}” kiemelt státusza: ${updated.isFeatured ? "IGEN" : "NEM"}`);
        } finally {
            setSubmitting(false);
        }
    };

    const handleCreateGame = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setErrorMsg(null);
        setInfoMsg(null);
        try {
            const res = await fetch("/api/admin/games", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: title.trim(),
                    description: description.trim(),
                    releaseYear: Number(releaseYear),
                    rating: Number(rating),
                    ratingSource: ratingSource.trim() || null,
                    genres: [],
                    platforms: [],
                }),
            });
            if (!res.ok) {
                setErrorMsg(await parseError(res));
                return;
            }
            const created: CatalogGame = await res.json();
            setGames((prev) => [created, ...prev]);
            setTitle("");
            setDescription("");
            setInfoMsg(`„${created.title}” hozzáadva a katalógushoz.`);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDeleteGame = async (gameId: number, gameTitle: string) => {
        setSubmitting(true);
        setErrorMsg(null);
        setInfoMsg(null);
        try {
            const res = await fetch(`/api/admin/games/${gameId}`, { method: "DELETE" });
            if (!res.ok) {
                setErrorMsg(await parseError(res));
                return;
            }
            setGames((prev) => prev.filter((g) => g.id !== gameId));
            setInfoMsg(`„${gameTitle}” törölve.`);
        } finally {
            setSubmitting(false);
        }
    };

    const handleRoleChange = async (userId: number, role: "USER" | "ADMIN") => {
        setSubmitting(true);
        setErrorMsg(null);
        setInfoMsg(null);
        try {
            const res = await fetch(`/api/admin/users/${userId}/role`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ role }),
            });
            if (!res.ok) {
                setErrorMsg(await parseError(res));
                return;
            }
            const updated: AdminUser = await res.json();
            setUsers((prev) => prev.map((u) => (u.id === userId ? updated : u)));
            setInfoMsg(`${updated.email} szerepköre frissítve: ${updated.role}`);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main className="mx-auto max-w-5xl px-4 py-8 text-slate-100">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white">Adminisztráció</h1>
                    <p className="text-sm text-slate-400">
                        Kiemelt listák (`isFeatured`), játékkatalógus és felhasználói szerepkörök kezelése.
                    </p>
                </div>

                <div className="flex gap-2">
                    {(["lists", "games", "users"] as const).map((key) => (
                        <button
                            key={key}
                            type="button"
                            onClick={() => setTab(key)}
                            className={`rounded-lg px-4 py-2 text-sm font-medium border transition ${
                                tab === key
                                    ? "bg-indigo-600 text-white border-indigo-500"
                                    : "bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800"
                            }`}
                        >
                            {key === "lists" ? "Listák" : key === "games" ? "Játékok" : "Felhasználók"}
                        </button>
                    ))}
                </div>
            </div>

            {errorMsg && (
                <div className="mb-4 rounded-lg border border-red-500/40 bg-red-950/60 px-4 py-3 text-sm text-red-200">
                    {errorMsg}
                </div>
            )}
            {infoMsg && (
                <div className="mb-4 rounded-lg border border-emerald-500/40 bg-emerald-950/60 px-4 py-3 text-sm text-emerald-200">
                    {infoMsg}
                </div>
            )}

            {loading ? (
                <p className="text-sm text-slate-400">Betöltés...</p>
            ) : forbidden ? (
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 text-sm text-slate-300">
                    Jelentkezz be egy <strong>ADMIN</strong> jogosultságú fiókkal a műveletek eléréséhez.
                </div>
            ) : tab === "lists" ? (
                <div className="space-y-4">
                    {lists.map((list) => (
                        <div
                            key={list.id}
                            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900/90 p-4"
                        >
                            <div>
                                <div className="flex items-center gap-2">
                                    <h2 className="font-semibold text-white">{list.name}</h2>
                                    {list.isFeatured && (
                                        <span className="rounded-full bg-amber-500/20 border border-amber-400/40 px-2.5 py-0.5 text-xs text-amber-300">
                      Kiemelt
                    </span>
                                    )}
                                </div>
                                <p className="text-xs text-slate-400">
                                    Tulajdonos: {list.ownerName} • {list.items.length} játék
                                </p>
                            </div>
                            <button
                                type="button"
                                disabled={submitting}
                                onClick={() => void handleToggleFeatured(list)}
                                className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
                            >
                                {list.isFeatured ? "Kiemelés levétele" : "Kiemelés"}
                            </button>
                        </div>
                    ))}
                </div>
            ) : tab === "games" ? (
                <div className="space-y-6">
                    <form
                        onSubmit={handleCreateGame}
                        className="rounded-xl border border-slate-800 bg-slate-900/90 p-5 space-y-4"
                    >
                        <h2 className="text-lg font-semibold text-white">Új játék felvétele</h2>
                        <div className="grid gap-4 sm:grid-cols-3">
                            <input
                                type="text"
                                required
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Cím"
                                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                            />
                            <input
                                type="number"
                                required
                                min={1950}
                                max={2100}
                                value={releaseYear}
                                onChange={(e) => setReleaseYear(e.target.value)}
                                placeholder="Év"
                                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                            />
                            <input
                                type="number"
                                step="0.1"
                                min="0"
                                max="10"
                                required
                                value={rating}
                                onChange={(e) => setRating(e.target.value)}
                                placeholder="Értékelés (0-10)"
                                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                            />
                        </div>
                        <input
                            type="text"
                            value={ratingSource}
                            onChange={(e) => setRatingSource(e.target.value)}
                            placeholder="Értékelés forrása (pl. IGN)"
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                        />
                        <textarea
                            required
                            rows={3}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Leírás"
                            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                        />
                        <button
                            type="submit"
                            disabled={submitting}
                            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
                        >
                            {submitting ? "Mentés..." : "Játék létrehozása"}
                        </button>
                    </form>

                    <div className="divide-y divide-slate-800 rounded-xl border border-slate-800 bg-slate-900/90">
                        {games.map((g) => (
                            <div key={g.id} className="flex items-center justify-between gap-4 p-4 text-sm">
                                <div>
                                    <span className="font-semibold text-white">{g.title}</span>{" "}
                                    <span className="text-slate-400">({g.releaseYear})</span>
                                    <span className="ml-2 text-xs text-amber-300">★ {g.rating}</span>
                                </div>
                                <button
                                    type="button"
                                    disabled={submitting}
                                    onClick={() => void handleDeleteGame(g.id, g.title)}
                                    className="rounded-lg border border-red-500/40 px-3 py-1 text-xs text-red-300 hover:bg-red-950/60"
                                >
                                    Törlés
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="divide-y divide-slate-800 rounded-xl border border-slate-800 bg-slate-900/90">
                    {users.map((u) => (
                        <div key={u.id} className="flex flex-wrap items-center justify-between gap-4 p-4 text-sm">
                            <div>
                                <div className="font-semibold text-white">{u.name}</div>
                                <div className="text-xs text-slate-400">{u.email}</div>
                            </div>
                            <select
                                value={u.role}
                                disabled={submitting}
                                onChange={(e) => void handleRoleChange(u.id, e.target.value as "USER" | "ADMIN")}
                                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white"
                            >
                                <option value="USER">USER</option>
                                <option value="ADMIN">ADMIN</option>
                            </select>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}