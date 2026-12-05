import fs from "node:fs";
import path from "node:path";
import { cookies } from "next/headers";

export const AUTH_COOKIE_NAME = "gp_token";

function readRootEnvApiUrl(): string | undefined {
    try {
        const rootEnvPath = path.resolve(process.cwd(), "..", ".env");
        if (!fs.existsSync(rootEnvPath)) return undefined;
        const content = fs.readFileSync(rootEnvPath, "utf8");
        const line = content
            .split(/\r?\n/)
            .map((l) => l.trim())
            .find((l) => l && !l.startsWith("#") && l.startsWith("API_URL="));
        if (!line) return undefined;
        return line.slice("API_URL=".length).trim().replace(/^["']|["']$/g, "");
    } catch {
        return undefined;
    }
}

export function getApiBaseUrl(): string {
    return process.env.API_URL ?? readRootEnvApiUrl() ?? "http://localhost:9090";
}

export async function getAuthTokenFromCookie(): Promise<string | undefined> {
    const cookieStore = await cookies();
    return cookieStore.get(AUTH_COOKIE_NAME)?.value;
}

export function buildCookieOptions(expiresAt?: string) {
    const maxAge = expiresAt
        ? Math.max(0, Math.floor((new Date(expiresAt).getTime() - Date.now()) / 1000))
        : 60 * 60 * 24;

    return {
        httpOnly: true,
        sameSite: "lax" as const,
        path: "/",
        secure: process.env.NODE_ENV === "production",
        maxAge,
    };
}