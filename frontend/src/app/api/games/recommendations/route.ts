import { NextRequest, NextResponse } from "next/server";
import { getApiBaseUrl, getAuthTokenFromCookie } from "@/lib/session";

export async function GET(request: NextRequest) {
    const token = await getAuthTokenFromCookie();
    if (!token) {
        return NextResponse.json(
            {
                title: "Unauthorized",
                status: 401,
                detail: "A személyre szabott ajánlóhoz jelentkezz be.",
            },
            { status: 401 }
        );
    }

    const limit = request.nextUrl.searchParams.get("limit") ?? "6";
    const baseUrl = getApiBaseUrl();

    try {
        const res = await fetch(
            `${baseUrl}/api/games/recommendations?limit=${encodeURIComponent(limit)}`,
            {
                headers: { Authorization: `Bearer ${token}` },
                cache: "no-store",
            }
        );
        const data = await res.json();
        return NextResponse.json(data, { status: res.status });
    } catch {
        return NextResponse.json(
            {
                title: "Service Unavailable",
                status: 503,
                detail: "Az ajánló szolgáltatás jelenleg nem érhető el.",
            },
            { status: 503 }
        );
    }
}