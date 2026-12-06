import { NextResponse } from "next/server";
import { proxyBackend } from "../_bff";

export async function GET(): Promise<NextResponse> {
    return proxyBackend("/api/lists/my", { method: "GET" });
}