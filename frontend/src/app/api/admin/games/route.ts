import { NextRequest, NextResponse } from "next/server";
import { proxyBackend } from "@/app/api/lists/_bff";

export async function POST(req: NextRequest): Promise<NextResponse> {
    const body = await req.text();
    return proxyBackend("/api/admin/games", { method: "POST", body });
}