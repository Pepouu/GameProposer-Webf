import { NextRequest, NextResponse } from "next/server";
import { getApiBaseUrl, getAuthTokenFromCookie } from "@/lib/session";

export async function PUT(request: NextRequest) {
    const token = await getAuthTokenFromCookie();
    if (!token) {
        return NextResponse.json(
            {
                title: "Unauthorized",
                status: 401,
                detail: "A kedvenc műfajok mentéséhez jelentkezz be.",
            },
            { status: 401 }
        );
    }

    const body = await request.json();
    const baseUrl = getApiBaseUrl();

    try {
        const res = await fetch(`${baseUrl}/api/users/me/genres`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(body),
        });
        const data = await res.json();
        return NextResponse.json(data, { status: res.status });
    } catch {
        return NextResponse.json(
            {
                title: "Service Unavailable",
                status: 503,
                detail: "A profil frissítése sikertelen a backend elérésének hiányában.",
            },
            { status: 503 }
        );
    }
}