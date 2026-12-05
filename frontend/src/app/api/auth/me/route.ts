import { NextResponse } from "next/server";
import { getApiBaseUrl, getAuthTokenFromCookie } from "@/lib/session";

export async function GET() {
    const token = await getAuthTokenFromCookie();
    if (!token) {
        return NextResponse.json({ user: null }, { status: 200 });
    }

    const backendRes = await fetch(`${getApiBaseUrl()}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });

    if (!backendRes.ok) {
        return NextResponse.json({ user: null }, { status: 200 });
    }

    const user = await backendRes.json();
    return NextResponse.json({ user });
}