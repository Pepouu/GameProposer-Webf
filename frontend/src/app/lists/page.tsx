"use client";

import React, { useCallback, useEffect, useState } from "react";
import type { CatalogGameSummary, GameListResponse, ListItemStatus } from "@/types/gameList";

const STATUS_OPTIONS: { value: ListItemStatus; label: string }[] = [
    { value: "WISHLIST", label: "WISHLIST" },
    { value: "PLAYING", label: "PLAYING" },
    { value: "COMPLETED", label: "COMPLETED" },
    { value: "FAVORITE", label: "FAVORITE" },
];

export default function ListsPage() {
    const [activeTab, setActiveTab] = useState<"my" | "public">("my");
    const [myLists, setMyLists] = useState<GameListResponse[]>([]);
    const [publicLists, setPublicLists] = useState<GameListResponse[]>([]);
    const [catalogGames, setCatalogGames] = useState<CatalogGameSummary[]>([]);

    const [loading, setLoading] = useState<boolean>(true);
    const [submitting, setSubmitting] = useState<boolean>(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [infoMsg, setInfoMsg] = useState<string | null>(null);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [isPublic, setIsPublic] = useState(false);

    const [selectedGameByList, setSelectedGameByList] = useState<Record<number, string>>({});
    const [selectedStatusByList, setSelectedStatusByList] = useState<Record<number, ListItemStatus>>({});

    const parseErrorMessage = async (res: Response): Promise<string> => {
        try {
            const data = await res.json();
            return data?.detail || data?.message || data?.title || `Hiba (${res.status})`;
        } catch {
            return `Hiba történt (${res.status})`;
        }
    };

    const loadCatalogGames = useCallback(async () => {
        try {
            const res = await fetch("/api/games", { cache: "no-store" });
            if (!res.ok) return;
            const data = await res.json();
            const list: unknown[] = Array.isArray(data)
                ? data
                : Array.isArray(data?.content)
                    ? data.content
                    : [];

            const mapped: CatalogGameSummary[] = list
                .filter((g: unknown): g is Record<string, unknown> => typeof g === "object" && g !== null)
                .map((g: Record<string, unknown>) => ({
                    id: Number(g.id),
                    title: String(g.title ?? `Játék #${g.id}`),
                    releaseYear: Number(g.releaseYear ?? 0),
                    rating: typeof g.rating === "number" ? g.rating : null,
                }))
                .filter((g: CatalogGameSummary) => Number.isFinite(g.id) && g.id > 0);

            setCatalogGames(mapped);
        } catch {
            // Ha nincs /api/games BFF route, csendben kihagyjuk
        }
    }, []);

    const loadLists = useCallback(async () => {
        setLoading(true);
        setErrorMsg(null);
        try {
            const [pubRes, myRes] = await Promise.all([
                fetch("/api/lists/public", { cache: "no-store" }),
                fetch("/api/lists/my", { cache: "no-store" }),
            ]);

            if (pubRes.ok) {
                const pubData: GameListResponse[] = await pubRes.json();
                setPublicLists(Array.isArray(pubData) ? pubData : []);
            }

            if (myRes.ok) {
                const myData: GameListResponse[] = await myRes.json();
                setMyLists(Array.isArray(myData) ? myData : []);
            } else if (myRes.status === 401 || myRes.status === 403) {
                setMyLists([]);
            } else {
                setErrorMsg(await parseErrorMessage(myRes));
            }
        } catch {
            setErrorMsg("Nem sikerült betölteni a játéklistákat.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        let active = true;

        const init = async () => {
            await loadCatalogGames();
            if (!active) return;
            await loadLists();
        };

        void init();

        return () => {
            active = false;
        };
    }, [loadCatalogGames, loadLists]);

    const handleCreateList = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) {
            setErrorMsg("Add meg a lista nevét.");
            return;
        }

        setSubmitting(true);
        setErrorMsg(null);
        setInfoMsg(null);
        try {
            const res = await fetch("/api/lists", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: name.trim(),
                    description: description.trim() || null,
                    isPublic,
                }),
            });

            if (!res.ok) {
                setErrorMsg(await parseErrorMessage(res));
                return;
            }

            const created: GameListResponse = await res.json();
            setMyLists((prev) => [created, ...prev]);
            if (created.isPublic) {
                setPublicLists((prev) => [created, ...prev]);
            }
            setName("");
            setDescription("");
            setIsPublic(false);
            setInfoMsg(`„${created.name}” lista létrehozva.`);
        } catch {
            setErrorMsg("Hiba a lista létrehozása közben.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleAddItem = async (listId: number) => {
        const rawGameId = selectedGameByList[listId] ?? (catalogGames[0] ? String(catalogGames[0].id) : "");
        const gameId = Number(rawGameId);
        const status: ListItemStatus = selectedStatusByList[listId] ?? "WISHLIST";

        if (!Number.isFinite(gameId) || gameId <= 0) {
            setErrorMsg("Válassz ki egy érvényes játékot.");
            return;
        }

        setSubmitting(true);
        setErrorMsg(null);
        setInfoMsg(null);
        try {
            const res = await fetch(`/api/lists/${listId}/items`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ gameId, status }),
            });

            if (!res.ok) {
                setErrorMsg(await parseErrorMessage(res));
                return;
            }

            const updated: GameListResponse = await res.json();
            setMyLists((prev) => prev.map((l) => (l.id === listId ? updated : l)));
            setInfoMsg("Játék hozzáadva / frissítve a listában.");
        } catch {
            setErrorMsg("Hiba a játék hozzáadásakor.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleStatusChange = async (listId: number, gameId: number, status: ListItemStatus) => {
        setSubmitting(true);
        setErrorMsg(null);
        setInfoMsg(null);
        try {
            const res = await fetch(`/api/lists/${listId}/items/${gameId}/status`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status }),
            });

            if (!res.ok) {
                setErrorMsg(await parseErrorMessage(res));
                return;
            }

            const updated: GameListResponse = await res.json();
            setMyLists((prev) => prev.map((l) => (l.id === listId ? updated : l)));
            setInfoMsg(`Státusz frissítve: ${status}`);
        } catch {
            setErrorMsg("Hiba a státusz módosításakor.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleRemoveItem = async (listId: number, gameId: number) => {
        setSubmitting(true);
        setErrorMsg(null);
        setInfoMsg(null);
        try {
            const res = await fetch(`/api/lists/${listId}/items/${gameId}`, {
                method: "DELETE",
            });

            if (!res.ok) {
                setErrorMsg(await parseErrorMessage(res));
                return;
            }

            const updated: GameListResponse = await res.json();
            setMyLists((prev) => prev.map((l) => (l.id === listId ? updated : l)));
            setInfoMsg("Játék eltávolítva a listából.");
        } catch {
            setErrorMsg("Hiba a játék törlésekor.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDeleteList = async (listId: number, listName: string) => {
        setSubmitting(true);
        setErrorMsg(null);
        setInfoMsg(null);
        try {
            const res = await fetch(`/api/lists/${listId}`, {
                method: "DELETE",
            });

            if (!res.ok) {
                setErrorMsg(await parseErrorMessage(res));
                return;
            }

            setMyLists((prev) => prev.filter((l) => l.id !== listId));
            setPublicLists((prev) => prev.filter((l) => l.id !== listId));
            setInfoMsg(`„${listName}” lista törölve.`);
        } catch {
            setErrorMsg("Hiba a lista törlése közben.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main className="mx-auto max-w-5xl px-4 py-8 text-slate-100">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">Játéklisták</h1>
                    <p className="text-sm text-slate-400">
                        Saját listák kezelése, státuszok (WISHLIST, PLAYING, COMPLETED, FAVORITE) és publikus listák.
                    </p>
                </div>

                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={() => setActiveTab("my")}
                        className={`rounded-lg px-4 py-2 text-sm font-medium border transition ${
                            activeTab === "my"
                                ? "bg-indigo-600 text-white border-indigo-500"
                                : "bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800"
                        }`}
                    >
                        Saját listáim ({myLists.length})
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab("public")}
                        className={`rounded-lg px-4 py-2 text-sm font-medium border transition ${
                            activeTab === "public"
                                ? "bg-indigo-600 text-white border-indigo-500"
                                : "bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800"
                        }`}
                    >
                        Publikus listák ({publicLists.length})
                    </button>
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

            {activeTab === "my" && (
                <>
                    <form
                        onSubmit={handleCreateList}
                        className="mb-8 rounded-xl border border-slate-800 bg-slate-900/90 p-5 shadow-md space-y-4"
                    >
                        <h2 className="text-lg font-semibold text-white">Új lista létrehozása</h2>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1">Lista neve *</label>
                                <input
                                    type="text"
                                    maxLength={120}
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="pl. 2026-os RPG kedvencek"
                                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1">Leírás</label>
                                <input
                                    type="text"
                                    maxLength={500}
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Rövid leírás a listáról..."
                                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                            <label className="inline-flex items-center gap-2 text-sm text-slate-300">
                                <input
                                    type="checkbox"
                                    checked={isPublic}
                                    onChange={(e) => setIsPublic(e.target.checked)}
                                    className="rounded border-slate-600 bg-slate-950 text-indigo-600"
                                />
                                Publikus lista (mások is megtekinthetik)
                            </label>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
                            >
                                {submitting ? "Mentés..." : "Lista létrehozása"}
                            </button>
                        </div>
                    </form>

                    {loading ? (
                        <p className="text-sm text-slate-400">Listák betöltése...</p>
                    ) : myLists.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/40 p-8 text-center text-sm text-slate-400">
                            Még nincs saját listád (vagy nem vagy bejelentkezve). Hozz létre egyet fent!
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {myLists.map((list) => {
                                const chosenGame =
                                    selectedGameByList[list.id] ?? (catalogGames[0] ? String(catalogGames[0].id) : "");
                                const chosenStatus = selectedStatusByList[list.id] ?? "WISHLIST";

                                return (
                                    <section
                                        key={list.id}
                                        className="rounded-xl border border-slate-800 bg-slate-900/90 p-5 shadow-md space-y-4"
                                    >
                                        <div className="flex flex-wrap items-start justify-between gap-3">
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <h3 className="text-lg font-semibold text-white">{list.name}</h3>
                                                    <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs text-slate-300">
                            {list.isPublic ? "Publikus" : "Privát"}
                          </span>
                                                </div>
                                                {list.description && (
                                                    <p className="mt-1 text-sm text-slate-400">{list.description}</p>
                                                )}
                                            </div>

                                            <button
                                                type="button"
                                                disabled={submitting}
                                                onClick={() => void handleDeleteList(list.id, list.name)}
                                                className="rounded-lg border border-red-500/40 px-3 py-1.5 text-xs font-medium text-red-300 hover:bg-red-950/60"
                                            >
                                                Lista törlése
                                            </button>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-2 border-t border-slate-800 pt-3">
                                            {catalogGames.length > 0 ? (
                                                <select
                                                    value={chosenGame}
                                                    onChange={(e) =>
                                                        setSelectedGameByList((prev) => ({ ...prev, [list.id]: e.target.value }))
                                                    }
                                                    className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-slate-100"
                                                >
                                                    {catalogGames.map((g) => (
                                                        <option key={g.id} value={String(g.id)}>
                                                            {g.title} ({g.releaseYear})
                                                        </option>
                                                    ))}
                                                </select>
                                            ) : (
                                                <input
                                                    type="number"
                                                    min={1}
                                                    value={chosenGame}
                                                    onChange={(e) =>
                                                        setSelectedGameByList((prev) => ({ ...prev, [list.id]: e.target.value }))
                                                    }
                                                    placeholder="Játék ID (pl. 1)"
                                                    className="w-36 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-slate-100 placeholder:text-slate-500"
                                                />
                                            )}

                                            <select
                                                value={chosenStatus}
                                                onChange={(e) =>
                                                    setSelectedStatusByList((prev) => ({
                                                        ...prev,
                                                        [list.id]: e.target.value as ListItemStatus,
                                                    }))
                                                }
                                                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-slate-100"
                                            >
                                                {STATUS_OPTIONS.map((opt) => (
                                                    <option key={opt.value} value={opt.value}>
                                                        {opt.label}
                                                    </option>
                                                ))}
                                            </select>

                                            <button
                                                type="button"
                                                disabled={submitting}
                                                onClick={() => void handleAddItem(list.id)}
                                                className="rounded-lg bg-slate-800 border border-slate-700 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-50"
                                            >
                                                + Hozzáadás
                                            </button>
                                        </div>

                                        {list.items.length === 0 ? (
                                            <p className="text-xs text-slate-500">Ebben a listában még nincs játék.</p>
                                        ) : (
                                            <div className="divide-y divide-slate-800 border-t border-slate-800">
                                                {list.items.map((item) => (
                                                    <div
                                                        key={item.id}
                                                        className="flex flex-wrap items-center justify-between gap-3 py-2.5 text-sm"
                                                    >
                                                        <div>
                                                            <span className="font-medium text-slate-100">{item.gameTitle}</span>{" "}
                                                            <span className="text-xs text-slate-400">({item.releaseYear})</span>
                                                        </div>

                                                        <div className="flex items-center gap-2">
                                                            <select
                                                                value={item.status}
                                                                disabled={submitting}
                                                                onChange={(e) =>
                                                                    void handleStatusChange(
                                                                        list.id,
                                                                        item.gameId,
                                                                        e.target.value as ListItemStatus
                                                                    )
                                                                }
                                                                className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs text-slate-100"
                                                            >
                                                                {STATUS_OPTIONS.map((opt) => (
                                                                    <option key={opt.value} value={opt.value}>
                                                                        {opt.label}
                                                                    </option>
                                                                ))}
                                                            </select>

                                                            <button
                                                                type="button"
                                                                disabled={submitting}
                                                                onClick={() => void handleRemoveItem(list.id, item.gameId)}
                                                                className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800"
                                                            >
                                                                Eltávolítás
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </section>
                                );
                            })}
                        </div>
                    )}
                </>
            )}

            {activeTab === "public" && (
                <div className="space-y-4">
                    {loading ? (
                        <p className="text-sm text-slate-400">Publikus listák betöltése...</p>
                    ) : publicLists.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/40 p-8 text-center text-sm text-slate-400">
                            Jelenleg nincs publikus játéklista.
                        </div>
                    ) : (
                        publicLists.map((list) => (
                            <section
                                key={list.id}
                                className="rounded-xl border border-slate-800 bg-slate-900/90 p-5 shadow-md space-y-3"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div>
                                        <h3 className="text-lg font-semibold text-white">{list.name}</h3>
                                        <p className="text-xs text-slate-400">Létrehozta: {list.ownerName}</p>
                                    </div>
                                    <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs text-slate-300">
                    {list.items.length} játék
                  </span>
                                </div>
                                {list.description && <p className="text-sm text-slate-400">{list.description}</p>}
                                {list.items.length > 0 && (
                                    <ul className="divide-y divide-slate-800 border-t border-slate-800 text-sm">
                                        {list.items.map((item) => (
                                            <li key={item.id} className="flex items-center justify-between py-2">
                        <span>
                          <span className="text-slate-100">{item.gameTitle}</span>{" "}
                            <span className="text-xs text-slate-400">({item.releaseYear})</span>
                        </span>
                                                <span className="rounded bg-slate-800 px-2 py-0.5 text-xs font-medium text-slate-300">
                          {item.status}
                        </span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </section>
                        ))
                    )}
                </div>
            )}
        </main>
    );
}