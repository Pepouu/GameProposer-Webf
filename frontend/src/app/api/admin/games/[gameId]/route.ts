import { NextRequest, NextResponse } from "next/server";
import { proxyBackend } from "@/app/api/lists/_bff";

type Params = { params: Promise<{ gameId: string }> };

export async function PUT(req: NextRequest, context: Params): Promise<NextResponse> {
    const { gameId } = await context.params;
    const body = await req.text();
    return proxyBackend(`/api/admin/games/${encodeURIComponent(gameId)}`, {
        method: "PUT",
        body,
    });
}

export async function DELETE(_req: NextRequest, context: Params): Promise<NextResponse> {
    const { gameId } = await context.params;
    return proxyBackend(`/api/admin/games/${encodeURIComponent(gameId)}`, {
        method: "DELETE",
    });
}