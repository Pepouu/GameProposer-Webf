import { NextRequest, NextResponse } from "next/server";
import { proxyBackend } from "../../_bff";

type Params = { params: Promise<{ listId: string }> };

export async function POST(req: NextRequest, context: Params): Promise<NextResponse> {
    const { listId } = await context.params;
    const body = await req.text();
    return proxyBackend(`/api/lists/${encodeURIComponent(listId)}/items`, {
        method: "POST",
        body,
    });
}