"use client";

import { FormEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { ProblemDetail } from "@/types/auth";

export default function LoginPage() {
    const router = useRouter();
    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [formError, setFormError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    function focusFirstInvalid(errors: Record<string, string>) {
        if (errors.email) emailRef.current?.focus();
        else if (errors.password) passwordRef.current?.focus();
    }

    function validateClient(): Record<string, string> {
        const errors: Record<string, string> = {};
        if (!email.trim()) errors.email = "Az e-mail cím megadása kötelező.";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            errors.email = "Érvényes e-mail címet adj meg.";
        }
        if (!password) errors.password = "A jelszó megadása kötelező.";
        return errors;
    }

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setFormError(null);

        const clientErrors = validateClient();
        setFieldErrors(clientErrors);
        if (Object.keys(clientErrors).length > 0) {
            focusFirstInvalid(clientErrors);
            return;
        }

        setSubmitting(true);
        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: email.trim(), password }),
            });

            const data = await res.json();
            if (!res.ok) {
                const pd = data as ProblemDetail;
                const serverErrors = pd.errors ?? {};
                setFieldErrors(serverErrors);
                setFormError(pd.detail ?? "Sikertelen bejelentkezés.");
                focusFirstInvalid(serverErrors);
                return;
            }

            router.push("/games");
            router.refresh();
        } catch {
            setFormError("Hálózati hiba történt a bejelentkezés során.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <main className="mx-auto max-w-md px-4 py-10">
            <h1 className="text-2xl font-bold text-white">Belépés</h1>
            <p className="mt-1 text-sm text-slate-400">
                Jelentkezz be a személyre szabott ajánlókhoz és saját listáidhoz.
            </p>

            <div className="mt-4 rounded border border-slate-800 bg-slate-900/70 p-3 text-xs text-slate-300">
                <p className="font-semibold text-indigo-300">Előre seedelt tesztfiókok (védéshez):</p>
                <p className="mt-1">USER: <code className="text-slate-100">player@gameproposer.local</code> / <code className="text-slate-100">PlayerPass123!</code></p>
                <p>ADMIN: <code className="text-slate-100">admin@gameproposer.local</code> / <code className="text-slate-100">AdminPass123!</code></p>
            </div>

            {formError && (
                <div
                    role="alert"
                    className="mt-4 rounded border border-red-500/50 bg-red-950/60 p-3 text-sm text-red-200"
                >
                    {formError}
                </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                    <label htmlFor="login-email" className="block text-sm font-medium text-slate-200">
                        E-mail cím
                    </label>
                    <input
                        ref={emailRef}
                        id="login-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? "login-email-error" : undefined}
                        className="mt-1 w-full rounded border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                    />
                    {fieldErrors.email && (
                        <p id="login-email-error" className="mt-1 text-xs text-red-400">
                            {fieldErrors.email}
                        </p>
                    )}
                </div>

                <div>
                    <label htmlFor="login-password" className="block text-sm font-medium text-slate-200">
                        Jelszó
                    </label>
                    <input
                        ref={passwordRef}
                        id="login-password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        aria-invalid={Boolean(fieldErrors.password)}
                        aria-describedby={fieldErrors.password ? "login-password-error" : undefined}
                        className="mt-1 w-full rounded border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                    />
                    {fieldErrors.password && (
                        <p id="login-password-error" className="mt-1 text-xs text-red-400">
                            {fieldErrors.password}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50"
                >
                    {submitting ? "Bejelentkezés..." : "Belépés"}
                </button>
            </form>

            <p className="mt-4 text-sm text-slate-400">
                Még nincs fiókod?{" "}
                <Link href="/register" className="text-indigo-400 hover:underline">
                    Regisztrálj itt
                </Link>
                .
            </p>
        </main>
    );
}