import { NextRequest, NextResponse } from "next/server";
import { proxyBackend } from "../_bff";

type Params = { params: Promise<{ listId: string }> };

export async function DELETE(_req: NextRequest, context: Params): Promise<NextResponse> {
    const { listId } = await context.params;
    return proxyBackend(`/api/lists/${encodeURIComponent(listId)}`, {
        method: "DELETE",
    });
}