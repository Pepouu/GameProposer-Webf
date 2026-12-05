"use client";

import { FormEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { ProblemDetail } from "@/types/auth";

function utf8ByteLength(value: string): number {
    return new TextEncoder().encode(value).length;
}

export default function RegisterPage() {
    const router = useRouter();
    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const confirmRef = useRef<HTMLInputElement>(null);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [formError, setFormError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    function focusFirstInvalid(errors: Record<string, string>) {
        if (errors.name) nameRef.current?.focus();
        else if (errors.email) emailRef.current?.focus();
        else if (errors.password) passwordRef.current?.focus();
        else if (errors.confirmPassword) confirmRef.current?.focus();
    }

    function validateClient(): Record<string, string> {
        const errors: Record<string, string> = {};
        if (name.trim().length < 2) {
            errors.name = "A név legalább 2 karakter legyen.";
        }
        if (!email.trim()) {
            errors.email = "Az e-mail cím megadása kötelező.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            errors.email = "Érvényes e-mail címet adj meg.";
        }
        if (password.length < 8) {
            errors.password = "A jelszó legalább 8 karakter legyen.";
        } else if (utf8ByteLength(password) > 72) {
            errors.password = "A jelszó legfeljebb 72 bájt lehet (bcrypt korlát).";
        }
        if (password !== confirmPassword) {
            errors.confirmPassword = "A két jelszó nem egyezik.";
        }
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
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: name.trim(),
                    email: email.trim(),
                    password,
                    confirmPassword,
                }),
            });

            const data = await res.json();
            if (!res.ok) {
                const pd = data as ProblemDetail;
                const serverErrors = pd.errors ?? {};
                setFieldErrors(serverErrors);
                setFormError(pd.detail ?? "Sikertelen regisztráció.");
                focusFirstInvalid(serverErrors);
                return;
            }

            router.push("/login?registered=1");
            router.refresh();
        } catch {
            setFormError("Hálózati hiba történt a regisztráció során.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <main className="mx-auto max-w-md px-4 py-10">
            <h1 className="text-2xl font-bold text-white">Regisztráció</h1>
            <p className="mt-1 text-sm text-slate-400">
                Hozz létre fiókot a műfaj-ajánló és a saját játéklisták használatához.
            </p>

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
                    <label htmlFor="reg-name" className="block text-sm font-medium text-slate-200">
                        Név
                    </label>
                    <input
                        ref={nameRef}
                        id="reg-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? "reg-name-error" : undefined}
                        className="mt-1 w-full rounded border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                    />
                    {fieldErrors.name && (
                        <p id="reg-name-error" className="mt-1 text-xs text-red-400">
                            {fieldErrors.name}
                        </p>
                    )}
                </div>

                <div>
                    <label htmlFor="reg-email" className="block text-sm font-medium text-slate-200">
                        E-mail cím
                    </label>
                    <input
                        ref={emailRef}
                        id="reg-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? "reg-email-error" : undefined}
                        className="mt-1 w-full rounded border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                    />
                    {fieldErrors.email && (
                        <p id="reg-email-error" className="mt-1 text-xs text-red-400">
                            {fieldErrors.email}
                        </p>
                    )}
                </div>

                <div>
                    <label htmlFor="reg-password" className="block text-sm font-medium text-slate-200">
                        Jelszó (8–72 bájt)
                    </label>
                    <input
                        ref={passwordRef}
                        id="reg-password"
                        name="password"
                        type="password"
                        autoComplete="new-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        aria-invalid={Boolean(fieldErrors.password)}
                        aria-describedby={fieldErrors.password ? "reg-password-error" : undefined}
                        className="mt-1 w-full rounded border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                    />
                    {fieldErrors.password && (
                        <p id="reg-password-error" className="mt-1 text-xs text-red-400">
                            {fieldErrors.password}
                        </p>
                    )}
                </div>

                <div>
                    <label htmlFor="reg-confirm" className="block text-sm font-medium text-slate-200">
                        Jelszó megerősítése
                    </label>
                    <input
                        ref={confirmRef}
                        id="reg-confirm"
                        name="confirmPassword"
                        type="password"
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        aria-invalid={Boolean(fieldErrors.confirmPassword)}
                        aria-describedby={fieldErrors.confirmPassword ? "reg-confirm-error" : undefined}
                        className="mt-1 w-full rounded border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                    />
                    {fieldErrors.confirmPassword && (
                        <p id="reg-confirm-error" className="mt-1 text-xs text-red-400">
                            {fieldErrors.confirmPassword}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50"
                >
                    {submitting ? "Regisztráció..." : "Fiók létrehozása"}
                </button>
            </form>

            <p className="mt-4 text-sm text-slate-400">
                Már van fiókod?{" "}
                <Link href="/login" className="text-indigo-400 hover:underline">
                    Lépj be
                </Link>
                .
            </p>
        </main>
    );
}