import { NextRequest, NextResponse } from "next/server";
import { getApiBaseUrl } from "@/lib/session";

export async function POST(req: NextRequest) {
    const body = await req.json();

    const backendRes = await fetch(`${getApiBaseUrl()}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        cache: "no-store",
    });

    const data = await backendRes.json();
    return NextResponse.json(data, { status: backendRes.status });
}