import { NextRequest, NextResponse } from "next/server";
import { proxyBackend } from "@/app/api/lists/_bff";

type Params = { params: Promise<{ listId: string }> };

export async function PATCH(req: NextRequest, context: Params): Promise<NextResponse> {
    const { listId } = await context.params;
    const body = await req.text();
    return proxyBackend(`/api/admin/lists/${encodeURIComponent(listId)}/featured`, {
        method: "PATCH",
        body,
    });
}