"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { ALL_GENRES, type Genre } from "@/types/game";
import type { UserProfile } from "@/types/auth";

export default function ProfilePage() {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [selectedGenres, setSelectedGenres] = useState<Genre[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let active = true;
        fetch("/api/auth/me", { cache: "no-store" })
            .then((res) => (res.ok ? res.json() : { user: null }))
            .then((data) => {
                if (!active) return;
                const currentUser: UserProfile | null = data.user ?? null;
                setUser(currentUser);
                setSelectedGenres(
                    Array.isArray(currentUser?.preferredGenres)
                        ? (currentUser.preferredGenres as Genre[])
                        : []
                );
            })
            .catch(() => {
                if (active) setUser(null);
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    function toggleGenre(genre: Genre) {
        setMessage(null);
        setSelectedGenres((prev) =>
            prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
        );
    }

    async function handleSave(e: FormEvent) {
        e.preventDefault();
        setSaving(true);
        setMessage(null);
        setError(null);

        try {
            const res = await fetch("/api/users/me/genres", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ preferredGenres: selectedGenres }),
            });

            const data = await res.json();
            if (!res.ok) {
                setError(data?.detail ?? "Nem sikerült elmenteni a kedvenc műfajokat.");
                return;
            }

            setUser(data);
            setSelectedGenres(Array.isArray(data.preferredGenres) ? data.preferredGenres : []);
            setMessage("Kedvenc műfajok sikeresen elmentve! Az ajánlód frissült.");
        } catch {
            setError("Hálózati hiba történt a mentés során.");
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return (
            <main className="mx-auto max-w-3xl px-4 py-10">
                <p className="text-sm text-slate-400">Profil betöltése...</p>
            </main>
        );
    }

    if (!user) {
        return (
            <main className="mx-auto max-w-xl px-4 py-12 text-center">
                <h1 className="text-2xl font-bold text-white">Bejelentkezés szükséges</h1>
                <p className="mt-2 text-sm text-slate-400">
                    A profilod és a kedvenc műfajaid kezeléséhez jelentkezz be.
                </p>
                <Link
                    href="/login"
                    className="mt-5 inline-block rounded bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
                >
                    Ugrás a belépéshez
                </Link>
            </main>
        );
    }

    return (
        <main className="mx-auto max-w-3xl px-4 py-10">
            <h1 className="text-2xl font-bold text-white">Felhasználói profil</h1>
            <p className="mt-1 text-sm text-slate-400">
                Állítsd be a kedvenc műfajaidat a személyre szabott játékajánlásokhoz.
            </p>

            <section className="mt-6 rounded-xl border border-slate-800 bg-slate-900/70 p-5">
                <dl className="grid gap-4 sm:grid-cols-3">
                    <div>
                        <dt className="text-xs text-slate-400">Név</dt>
                        <dd className="mt-0.5 font-semibold text-white">{user.name}</dd>
                    </div>
                    <div>
                        <dt className="text-xs text-slate-400">E-mail cím</dt>
                        <dd className="mt-0.5 text-sm text-slate-200">{user.email}</dd>
                    </div>
                    <div>
                        <dt className="text-xs text-slate-400">Szerepkör</dt>
                        <dd className="mt-0.5">
              <span className="rounded bg-indigo-500/20 px-2 py-0.5 text-xs font-semibold text-indigo-300">
                {user.role}
              </span>
                        </dd>
                    </div>
                </dl>
            </section>

            <form
                onSubmit={handleSave}
                className="mt-6 rounded-xl border border-slate-800 bg-slate-900/70 p-5"
            >
                <h2 className="text-lg font-semibold text-white">Kedvenc műfajok</h2>
                <p className="mt-1 text-xs text-slate-400">
                    Válassz ki egy vagy több műfajt. A katalógus tetején ezek alapján rangsoroljuk az ajánlókat.
                </p>

                {message && (
                    <div
                        role="status"
                        className="mt-4 rounded border border-emerald-500/40 bg-emerald-950/60 p-3 text-sm text-emerald-200"
                    >
                        {message}{" "}
                        <Link href="/games" className="font-semibold underline">
                            Megnézem az ajánlásokat →
                        </Link>
                    </div>
                )}

                {error && (
                    <div
                        role="alert"
                        className="mt-4 rounded border border-red-500/50 bg-red-950/60 p-3 text-sm text-red-200"
                    >
                        {error}
                    </div>
                )}

                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
                    {ALL_GENRES.map((g) => {
                        const active = selectedGenres.includes(g);
                        return (
                            <button
                                key={g}
                                type="button"
                                onClick={() => toggleGenre(g)}
                                aria-pressed={active}
                                className={`rounded-lg border px-3 py-2 text-left text-sm font-medium transition ${
                                    active
                                        ? "border-indigo-500 bg-indigo-600/30 text-white"
                                        : "border-slate-700 bg-slate-950/70 text-slate-300 hover:border-slate-600"
                                }`}
                            >
                                <span className="mr-1.5">{active ? "✓" : "+"}</span>
                                {g}
                            </button>
                        );
                    })}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                        type="submit"
                        disabled={saving}
                        className="rounded bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50"
                    >
                        {saving ? "Mentés..." : "Kedvenc műfajok mentése"}
                    </button>
                    <button
                        type="button"
                        onClick={() => setSelectedGenres([])}
                        className="rounded border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-300 hover:bg-slate-700"
                    >
                        Kijelölés törlése
                    </button>
                </div>
            </form>
        </main>
    );
}