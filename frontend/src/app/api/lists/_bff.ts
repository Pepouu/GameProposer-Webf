import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const API_BASE = (process.env.API_URL ?? "http://localhost:9090").replace(/\/+$/, "");
const TOKEN_COOKIE_NAMES = ["gp_token", "token", "access_token"];

export async function getAuthHeader(): Promise<Record<string, string>> {
    const cookieStore = await cookies();
    for (const name of TOKEN_COOKIE_NAMES) {
        const val = cookieStore.get(name)?.value;
        if (val) {
            return { Authorization: `Bearer ${val}` };
        }
    }
    return {};
}

export async function proxyBackend(path: string, init: RequestInit = {}): Promise<NextResponse> {
    const authHeader = await getAuthHeader();
    const headers: HeadersInit = {
        "Content-Type": "application/json",
        ...authHeader,
        ...(init.headers ?? {}),
    };

    try {
        const res = await fetch(`${API_BASE}${path}`, {
            ...init,
            headers,
            cache: "no-store",
        });

        if (res.status === 204) {
            return new NextResponse(null, { status: 204 });
        }

        const contentType = res.headers.get("content-type") ?? "";
        if (contentType.includes("application/json")) {
            const data = await res.json();
            return NextResponse.json(data, { status: res.status });
        }

        const text = await res.text();
        return NextResponse.json(
            { message: text || `Backend hiba (${res.status})` },
            { status: res.status }
        );
    } catch {
        return NextResponse.json(
            { message: "Nem sikerült elérni a backend szolgáltatást." },
            { status: 502 }
        );
    }
}