"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { UserProfile } from "@/types/auth";

export function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const [user, setUser] = useState<UserProfile | null>(null);
    const [loggingOut, setLoggingOut] = useState(false);

    useEffect(() => {
        let active = true;
        fetch("/api/auth/me", { cache: "no-store" })
            .then((res) => (res.ok ? res.json() : { user: null }))
            .then((data) => {
                if (active) setUser(data.user ?? null);
            })
            .catch(() => {
                if (active) setUser(null);
            });
        return () => {
            active = false;
        };
    }, [pathname]);

    async function handleLogout() {
        setLoggingOut(true);
        try {
            await fetch("/api/auth/logout", { method: "POST" });
            setUser(null);
            router.push("/login");
            router.refresh();
        } finally {
            setLoggingOut(false);
        }
    }

    const navLinkClass = (href: string) =>
        `px-3 py-1.5 rounded text-sm font-medium transition ${
            pathname === href
                ? "bg-indigo-600 text-white"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
        }`;

    return (
        <header className="border-b border-slate-800 bg-slate-900/95 text-slate-100">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3">
                <div className="flex items-center gap-6">
                    <Link href="/" className="text-lg font-bold tracking-tight text-white">
                        GameProposer
                    </Link>
                    <nav aria-label="Fő navigáció" className="flex items-center gap-2">
                        <Link href="/games" className={navLinkClass("/games")}>
                            Katalógus
                        </Link>
                        <Link href="/lists" className={navLinkClass("/lists")}>
                            Listák
                        </Link>
                        {user?.role === "ADMIN" && (
                            <Link href="/admin" className={navLinkClass("/admin")}>
                                Admin
                            </Link>
                        )}
                    </nav>
                </div>

                <div className="flex items-center gap-3">
                    {user ? (
                        <>
                            <Link href="/profile" className={navLinkClass("/profile")}>
                                {user.name}{" "}
                                <span className="ml-1 rounded bg-slate-800 px-1.5 py-0.5 text-xs text-indigo-300">
                  {user.role}
                </span>
                            </Link>
                            <button
                                type="button"
                                onClick={handleLogout}
                                disabled={loggingOut}
                                className="rounded border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm font-medium text-slate-200 hover:bg-slate-700 disabled:opacity-50"
                            >
                                {loggingOut ? "Kilépés..." : "Kilépés"}
                            </button>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className={navLinkClass("/login")}>
                                Belépés
                            </Link>
                            <Link
                                href="/register"
                                className="rounded bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-500"
                            >
                                Regisztráció
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}