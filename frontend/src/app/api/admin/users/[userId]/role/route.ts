import { NextRequest, NextResponse } from "next/server";
import { proxyBackend } from "@/app/api/lists/_bff";

type Params = { params: Promise<{ userId: string }> };

export async function PATCH(req: NextRequest, context: Params): Promise<NextResponse> {
    const { userId } = await context.params;
    const body = await req.text();
    return proxyBackend(`/api/admin/users/${encodeURIComponent(userId)}/role`, {
        method: "PATCH",
        body,
    });
}