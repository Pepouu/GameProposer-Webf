import { NextRequest, NextResponse } from "next/server";
import { proxyBackend } from "./_bff";

export async function POST(req: NextRequest): Promise<NextResponse> {
    const body = await req.text();
    return proxyBackend("/api/lists", {
        method: "POST",
        body,
    });
}