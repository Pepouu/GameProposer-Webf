import { NextRequest, NextResponse } from "next/server";
import { proxyBackend } from "../../../../_bff";

type Params = { params: Promise<{ listId: string; gameId: string }> };

export async function PATCH(req: NextRequest, context: Params): Promise<NextResponse> {
    const { listId, gameId } = await context.params;
    const body = await req.text();
    return proxyBackend(
        `/api/lists/${encodeURIComponent(listId)}/items/${encodeURIComponent(gameId)}/status`,
        {
            method: "PATCH",
            body,
        }
    );
}