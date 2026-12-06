import { NextResponse } from "next/server";
import { proxyBackend } from "@/app/api/lists/_bff";

export async function GET(): Promise<NextResponse> {
    return proxyBackend("/api/admin/users", { method: "GET" });
}