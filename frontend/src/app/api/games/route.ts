import { NextRequest, NextResponse } from "next/server";
import { getApiBaseUrl } from "@/lib/session";

export async function GET(request: NextRequest) {
    const search = request.nextUrl.searchParams.toString();
    const baseUrl = getApiBaseUrl();
    const targetUrl = `${baseUrl}/api/games${search ? `?${search}` : ""}`;

    try {
        const res = await fetch(targetUrl, { cache: "no-store" });
        const data = await res.json();
        return NextResponse.json(data, { status: res.status });
    } catch {
        return NextResponse.json(
            {
                title: "Service Unavailable",
                status: 503,
                detail: "A backend játék-katalógus szolgáltatás nem érhető el.",
            },
            { status: 503 }
        );
    }
}