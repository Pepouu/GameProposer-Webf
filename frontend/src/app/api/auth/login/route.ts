import { NextRequest, NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, buildCookieOptions, getApiBaseUrl } from "@/lib/session";

export async function POST(req: NextRequest) {
    const body = await req.json();

    const backendRes = await fetch(`${getApiBaseUrl()}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        cache: "no-store",
    });

    const data = await backendRes.json();

    if (!backendRes.ok) {
        return NextResponse.json(data, { status: backendRes.status });
    }

    const response = NextResponse.json({
        role: data.role,
        user: data.user,
    });

    // A JWT kizárólag HttpOnly sütibe kerül, soha nem kerül kliensoldali JSON/localStorage-ba
    response.cookies.set(AUTH_COOKIE_NAME, data.token, buildCookieOptions(data.expiresAt));
    return response;
}